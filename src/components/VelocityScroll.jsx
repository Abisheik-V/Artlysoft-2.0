import { useEffect, useRef, useState } from "react";
import {
  LazyMotion,
  domAnimation,
  m,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

function wrap(min, max, v) {
  const rangeSize = max - min;
  if (rangeSize === 0) return min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

function ParallaxText({ items, text, baseVelocity = 2, className = "" }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  const prefersReduced = useReducedMotion();
  const [repetitions, setRepetitions] = useState(3);
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const directionFactor = useRef(1);

  const trackKey = items ? items.join("|") : text;

  useEffect(() => {
    const calculateRepetitions = () => {
      if (containerRef.current && textRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const textWidth = textRef.current.offsetWidth;
        if (textWidth > 0 && containerWidth > 0) {
          const newRepetitions = Math.max(
            2,
            Math.ceil(containerWidth / textWidth) + 2
          );
          setRepetitions(newRepetitions);
        }
      }
    };

    calculateRepetitions();
    window.addEventListener("resize", calculateRepetitions);
    return () => window.removeEventListener("resize", calculateRepetitions);
  }, [trackKey]);

  const x = useTransform(baseX, (v) => `${wrap(-100 / repetitions, 0, v)}%`);

  useAnimationFrame((_t, delta) => {
    if (prefersReduced) return;

    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    const factor = velocityFactor.get();
    if (factor < 0) {
      directionFactor.current = -1;
    } else if (factor > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * factor;
    baseX.set(baseX.get() + moveBy);
  });

  const renderTrackChunk = () => {
    if (items && items.length > 0) {
      return items.map((label) => (
        <span key={label} className="artly-vscroll-token">
          <span className="artly-vscroll-label">{label}</span>
          <span className="artly-vscroll-dot" aria-hidden="true" />
        </span>
      ));
    }

    return <span className="artly-vscroll-token">{text} </span>;
  };

  return (
    <div className="artly-vscroll-row" ref={containerRef}>
      <LazyMotion features={domAnimation}>
        <m.div className={`artly-vscroll-track ${className}`} style={{ x }}>
          {Array.from({ length: repetitions }).map((_, i) => (
            <span
              key={`${trackKey}-rep-${i}`}
              ref={i === 0 ? textRef : null}
              aria-hidden={i > 0 ? "true" : undefined}
              className="artly-vscroll-chunk"
            >
              {renderTrackChunk()}
            </span>
          ))}
        </m.div>
      </LazyMotion>
    </div>
  );
}

export function VelocityScroll({
  text = "",
  secondaryText,
  items,
  secondaryItems,
  default_velocity = 2,
  className = "",
  rowTwoClassName = "",
}) {
  const row1Items = items;
  const row2Items = secondaryItems ?? items;
  const row2Text = secondaryText ?? text;

  return (
    <div className="artly-vscroll-root">
      <ParallaxText
        items={row1Items}
        text={text}
        baseVelocity={default_velocity}
        className={className}
      />
      <ParallaxText
        items={row2Items}
        text={row2Text}
        baseVelocity={-default_velocity}
        className={rowTwoClassName || className}
      />
    </div>
  );
}

export default VelocityScroll;
