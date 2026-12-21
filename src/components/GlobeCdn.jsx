import { useCallback, useEffect, useRef, useState } from "react";
import createGlobe from "cobe";

const BANGALORE_ORIGIN = {
  id: "blr",
  location: [12.9716, 77.5946],
  region: "BLR · Bengaluru HQ",
  city: "Bengaluru",
};

const DEFAULT_PARTNER_ROUTES = [
  {
    id: "blr-sin",
    targetId: "sin",
    region: "SIN · Singapore",
    city: "Singapore",
    location: [1.3521, 103.8198],
  },
  {
    id: "blr-dxb",
    targetId: "dxb",
    region: "DXB · Dubai",
    city: "Dubai",
    location: [25.2048, 55.2708],
  },
  {
    id: "blr-hnd",
    targetId: "hnd",
    region: "TYO · Tokyo",
    city: "Tokyo",
    location: [35.6762, 139.6503],
  },
  {
    id: "blr-syd",
    targetId: "syd",
    region: "SYD · Sydney",
    city: "Sydney",
    location: [-33.8688, 151.2093],
  },
  {
    id: "blr-lon",
    targetId: "lon",
    region: "LON · London",
    city: "London",
    location: [51.5072, -0.1276],
  },
  {
    id: "blr-fra",
    targetId: "fra",
    region: "FRA · Frankfurt",
    city: "Frankfurt",
    location: [50.1109, 8.6821],
  },
  {
    id: "blr-nyc",
    targetId: "nyc",
    region: "NYC · New York",
    city: "New York",
    location: [40.7128, -74.006],
  },
  {
    id: "blr-sfo",
    targetId: "sfo",
    region: "SFO · San Francisco",
    city: "San Francisco",
    location: [37.7749, -122.4194],
  },
  {
    id: "blr-gru",
    targetId: "gru",
    region: "GRU · Sao Paulo",
    city: "Sao Paulo",
    location: [-23.5505, -46.6333],
  },
];

const INITIAL_PHI = (3 * Math.PI) / 2 - (BANGALORE_ORIGIN.location[1] * Math.PI) / 180;
const BASE_THETA = 0.24;
const STAGGER_SEC = 0.95;
const TRAVEL_SEC = 1.15;
const HOLD_SEC = 4.5;

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

const PYRAMID_FACES = [
  {
    color: "#0b4da2",
    transform: "rotateY(0deg) translateZ(4px) rotateX(19.5deg)",
  },
  {
    color: "#1d4ed8",
    transform: "rotateY(120deg) translateZ(4px) rotateX(19.5deg)",
  },
  {
    color: "#0ea5e9",
    transform: "rotateY(240deg) translateZ(4px) rotateX(19.5deg)",
  },
  {
    color: "#093d82",
    transform: "rotateX(-90deg) rotateZ(60deg) translateY(4px)",
  },
];

export function GlobeCdn({
  origin = BANGALORE_ORIGIN,
  routes = DEFAULT_PARTNER_ROUTES,
  className = "",
  speed = 0.0032,
  onRouteProgress,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const pointerInteracting = useRef(null);
  const dragOffset = useRef({ phi: 0, theta: 0 });
  const phiOffsetRef = useRef(0);
  const thetaOffsetRef = useRef(0);
  const isPausedRef = useRef(false);
  const onProgressRef = useRef(onRouteProgress);

  const [arrivedCount, setArrivedCount] = useState(0);
  const [activeRouteIndex, setActiveRouteIndex] = useState(0);

  useEffect(() => {
    onProgressRef.current = onRouteProgress;
  }, [onRouteProgress]);

  const handlePointerDown = useCallback((e) => {
    pointerInteracting.current = { x: e.clientX, y: e.clientY };
    if (canvasRef.current) canvasRef.current.style.cursor = "grabbing";
    isPausedRef.current = true;
  }, []);

  const handlePointerUp = useCallback(() => {
    if (pointerInteracting.current !== null) {
      phiOffsetRef.current += dragOffset.current.phi;
      thetaOffsetRef.current += dragOffset.current.theta;
      dragOffset.current = { phi: 0, theta: 0 };
    }
    pointerInteracting.current = null;
    if (canvasRef.current) canvasRef.current.style.cursor = "grab";
    isPausedRef.current = false;
  }, []);

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (pointerInteracting.current !== null) {
        dragOffset.current = {
          phi: (e.clientX - pointerInteracting.current.x) / 300,
          theta: (e.clientY - pointerInteracting.current.y) / 900,
        };
      }
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [handlePointerUp]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;

    let globe = null;
    let animationId = 0;
    let ro = null;
    let io = null;
    let visible = true;
    let phi = INITIAL_PHI;
    let elapsedSec = 0;
    let lastTime = performance.now();
    let prevArrived = -1;
    let prevActive = -1;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const totalCycleSec =
      routes.length * STAGGER_SEC + TRAVEL_SEC + HOLD_SEC;

    const buildDynamicData = (cycleTime) => {
      let arrived = 0;
      let launching = 0;

      const arcList = routes.map((route, idx) => {
        const start = idx * STAGGER_SEC;
        const raw = prefersReduced
          ? 1
          : Math.max(0, Math.min(1, (cycleTime - start) / TRAVEL_SEC));
        const progress = easeOutCubic(raw);

        if (raw >= 0.98) {
          arrived = idx + 1;
        }
        if (raw > 0 && raw < 1) {
          launching = idx;
        } else if (raw >= 1) {
          launching = idx;
        }

        return {
          id: route.id,
          from: origin.location,
          to: route.location,
          progress,
        };
      });

      const markerList = [
        {
          id: origin.id,
          location: origin.location,
          size: 0.024,
          color: [0.043, 0.302, 0.635],
        },
        ...routes.map((route, idx) => {
          const isArrived = idx < arrived;
          return {
            id: route.targetId,
            location: route.location,
            size: isArrived ? 0.014 : 0.005,
            color: isArrived ? [0.055, 0.647, 0.914] : [0.58, 0.64, 0.72],
          };
        }),
      ];

      return { arcList, markerList, arrived, launching };
    };

    const init = () => {
      const width = canvas.offsetWidth;
      if (width === 0 || globe) return;

      const initial = buildDynamicData(prefersReduced ? totalCycleSec : 0);

      try {
        globe = createGlobe(canvas, {
          devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
          width,
          height: width,
          phi: INITIAL_PHI,
          theta: BASE_THETA,
          dark: 0,
          diffuse: 1.35,
          mapSamples: 16000,
          mapBrightness: 6,
          baseColor: [0.95, 0.97, 1.0],
          markerColor: [0.043, 0.302, 0.635],
          glowColor: [0.8, 0.89, 0.99],
          markerElevation: 0.025,
          markers: initial.markerList,
          arcs: initial.arcList,
          arcColor: [0.043, 0.302, 0.635],
          arcWidth: 0.55,
          arcHeight: 0.28,
          opacity: 0.82,
        });
      } catch {
        return;
      }

      const animate = (now) => {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (!prefersReduced && visible && !document.hidden) {
          if (!isPausedRef.current) {
            phi += speed;
          }
          elapsedSec = (elapsedSec + dt) % totalCycleSec;
        }

        const currentTime = prefersReduced ? totalCycleSec : elapsedSec;
        const { arcList, markerList, arrived, launching } =
          buildDynamicData(currentTime);

        if (arrived !== prevArrived || launching !== prevActive) {
          if (arrived !== prevArrived) {
            prevArrived = arrived;
            setArrivedCount(arrived);
          }
          if (launching !== prevActive) {
            prevActive = launching;
            setActiveRouteIndex(launching);
          }
          onProgressRef.current?.({
            arrivedCount: arrived,
            activeIndex: launching,
          });
        }

        globe.update({
          phi: phi + phiOffsetRef.current + dragOffset.current.phi,
          theta: BASE_THETA + thetaOffsetRef.current + dragOffset.current.theta,
          arcs: arcList,
          markers: markerList,
        });

        animationId = requestAnimationFrame(animate);
      };

      animationId = requestAnimationFrame(animate);
      window.setTimeout(() => {
        if (canvasRef.current) canvasRef.current.style.opacity = "1";
      }, 40);
    };

    io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    if (canvas.offsetWidth > 0) {
      init();
    } else {
      ro = new ResizeObserver((entries) => {
        if (entries[0]?.contentRect.width > 0) {
          ro?.disconnect();
          init();
        }
      });
      ro.observe(canvas);
    }

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      ro?.disconnect();
      io?.disconnect();
      if (globe) globe.destroy();
    };
  }, [origin, routes, speed]);

  const allMarkers = [
    {
      id: origin.id,
      region: origin.region,
      isOrigin: true,
      arrived: true,
    },
    ...routes.map((route, idx) => ({
      id: route.targetId,
      region: route.region,
      isOrigin: false,
      arrived: idx < arrivedCount,
      active: idx === activeRouteIndex,
    })),
  ];

  return (
    <div ref={wrapRef} className={`artly-gcdn-wrap ${className}`}>
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        className="artly-gcdn-canvas"
        aria-label="Interactive global partnership network globe originating from Bengaluru"
      />

      {allMarkers.map((m) => (
        <div
          key={m.id}
          className={`artly-gcdn-marker ${m.isOrigin ? "is-origin" : ""} ${
            m.arrived ? "is-arrived" : ""
          }`}
          style={{
            positionAnchor: `--cobe-${m.id}`,
            opacity: m.arrived
              ? `var(--cobe-visible-${m.id}, 0)`
              : 0,
            filter: `blur(calc((1 - var(--cobe-visible-${m.id}, 0)) * 8px))`,
          }}
        >
          <div className="artly-gcdn-pyramid" aria-hidden="true">
            {PYRAMID_FACES.map((face, n) => (
              <div
                key={n}
                className="artly-gcdn-pyramid-face"
                style={{
                  borderBottomColor: m.isOrigin ? "#0b4da2" : face.color,
                  transform: face.transform,
                }}
              />
            ))}
          </div>
          <span className="artly-gcdn-marker-label">{m.region}</span>
        </div>
      ))}

      {routes.map((route, idx) => {
        const isArrived = idx < arrivedCount;
        return (
          <div
            key={route.id}
            className={`artly-gcdn-arc-tag ${isArrived ? "is-arrived" : ""}`}
            style={{
              positionAnchor: `--cobe-arc-${route.id}`,
              opacity: isArrived
                ? `var(--cobe-visible-arc-${route.id}, 0)`
                : 0,
              filter: `blur(calc((1 - var(--cobe-visible-arc-${route.id}, 0)) * 8px))`,
            }}
          >
            BLR &rarr; {route.city}
          </div>
        );
      })}
    </div>
  );
}

export default GlobeCdn;
