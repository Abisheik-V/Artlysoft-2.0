import { useCallback, useEffect, useRef, useState } from "react";
import createGlobe from "cobe";

const BANGALORE_ORIGIN = {
  id: "blr",
  location: [12.9716, 77.5946],
  region: "BLR · Bengaluru HQ",
  city: "Bengaluru",
  translate: "-108% -10px",
};

const DEFAULT_PARTNER_ROUTES = [
  {
    id: "blr-maa",
    targetId: "maa",
    region: "MAA · Chennai",
    city: "Chennai",
    location: [13.0827, 80.2707],
    translate: "14% -4px",
  },
  {
    id: "blr-vga",
    targetId: "vga",
    region: "VGA · Vijayawada",
    city: "Vijayawada",
    location: [16.5062, 80.648],
    translate: "12% -22px",
  },
  {
    id: "blr-kgi",
    targetId: "kgi",
    region: "KGI · Krishnagiri",
    city: "Krishnagiri",
    location: [12.5186, 78.2137],
    translate: "-92% 24px",
  },
];

const INITIAL_PHI = (3 * Math.PI) / 2 - (79.0 * Math.PI) / 180;
const BASE_THETA = 0.24;
const STAGGER_SEC = 1.15;
const TRAVEL_SEC = 1.1;
const HOLD_SEC = 3.2;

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
          arcWidth: 0.72,
          arcHeight: 0.14,
          opacity: 0.82,
        });
      } catch {
        return;
      }

      let swayPhase = 0;
      const animate = (now) => {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (!prefersReduced && visible && !document.hidden) {
          if (!isPausedRef.current) {
            swayPhase += speed * 110 * dt;
            phi = INITIAL_PHI + Math.sin(swayPhase) * 0.36;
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
      translate: origin.translate,
      isOrigin: true,
      arrived: true,
    },
    ...routes.map((route, idx) => ({
      id: route.targetId,
      region: route.region,
      translate: route.translate,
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
        aria-label="Interactive India partnership network globe originating from Bengaluru"
      />

      {allMarkers.map((m) => (
        <div
          key={m.id}
          className={`artly-gcdn-marker ${m.isOrigin ? "is-origin" : ""} ${
            m.arrived ? "is-arrived" : ""
          }`}
          style={{
            positionAnchor: `--cobe-${m.id}`,
            translate: m.translate || "-50% 0",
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
        const isCurrent = idx === activeRouteIndex && idx < arrivedCount;
        return (
          <div
            key={route.id}
            className={`artly-gcdn-arc-tag ${isCurrent ? "is-arrived" : ""}`}
            style={{
              positionAnchor: `--cobe-arc-${route.id}`,
              opacity: isCurrent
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
