import { useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";

function getBarPercentageHeight(scrollProgress, thresholdStart, thresholdEnd) {
  if (scrollProgress <= thresholdStart) return 0;
  if (scrollProgress >= thresholdEnd) return 100;
  return (
    ((scrollProgress - thresholdStart) / (thresholdEnd - thresholdStart)) * 100
  );
}

function PointItem({
  step,
  number,
  title,
  description,
  thresholdStart,
  thresholdEnd,
  scrollProgress,
  isCurrent,
  prefersReduced,
  onSelect,
}) {
  const barHeightPercentage = prefersReduced
    ? isCurrent
      ? 100
      : 0
    : getBarPercentageHeight(scrollProgress, thresholdStart, thresholdEnd);
  const isActive = prefersReduced ? isCurrent : barHeightPercentage > 0;

  return (
    <div
      className={`artly-srev-point ${isActive ? "is-active" : "is-muted"} ${
        isCurrent ? "is-current" : ""
      }`}
    >
      <div className="artly-srev-point-head">
        <span className="artly-srev-step-badge">{step}</span>
        <span className="artly-srev-num">{number}</span>
      </div>

      <div className="artly-srev-point-body">
        <div className="artly-srev-rail" aria-hidden="true">
          <span className="artly-srev-rail-track" />
          <span
            className="artly-srev-rail-fill"
            style={{ height: `${barHeightPercentage}%` }}
          />
        </div>

        <div className="artly-srev-text">
          <button
            type="button"
            className="artly-srev-trigger"
            onClick={onSelect}
          >
            <h3 className="artly-srev-point-title">{title}</h3>
            <p className="artly-srev-point-desc">{description}</p>
          </button>
        </div>
      </div>
    </div>
  );
}

export function ScrollRevealContentA({ items = [], className = "" }) {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [manualIndex, setManualIndex] = useState(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollProgress(latest);
    if (manualIndex !== null) setManualIndex(null);
  });

  const count = items.length || 1;
  const stepSpan = 1 / count;
  const scrollIndex = Math.min(
    count - 1,
    Math.max(0, Math.floor(scrollProgress * count))
  );
  const activeIndex = manualIndex ?? (prefersReduced ? 0 : scrollIndex);

  return (
    <div
      ref={containerRef}
      className={`artly-srev-root ${className}`}
      style={{ "--artly-srev-steps": count }}
    >
      <div className="artly-srev-sticky-wrap">
        <div className="artly-srev-grid">
          <div className="artly-srev-points">
            {items.map((item, idx) => {
              const start = idx * stepSpan;
              const end = (idx + 1) * stepSpan;
              return (
                <PointItem
                  key={item.number}
                  step={item.step}
                  number={item.number}
                  title={item.title}
                  description={item.description}
                  thresholdStart={start}
                  thresholdEnd={end}
                  scrollProgress={scrollProgress}
                  isCurrent={idx === activeIndex}
                  prefersReduced={Boolean(prefersReduced)}
                  onSelect={() => setManualIndex(idx)}
                />
              );
            })}
          </div>

          <div className="artly-srev-visual-col" aria-live="polite">
            <div className="artly-srev-stage">
              {items.map((item, idx) => {
                const Icon = item.Icon;
                const isVisible = idx === activeIndex;
                return (
                  <div
                    key={item.number}
                    className={`artly-srev-panel ${
                      isVisible ? "is-visible" : ""
                    }`}
                    style={{ background: item.tint }}
                    aria-hidden={!isVisible}
                  >
                    <div className="artly-srev-panel-grid" aria-hidden="true" />
                    <span className="artly-srev-panel-watermark" aria-hidden="true">
                      {item.number}
                    </span>

                    <div className="artly-srev-panel-top">
                      <span className="artly-srev-panel-pill">{item.step}</span>
                      <span className="artly-srev-panel-counter">
                        {item.number} / {String(count).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="artly-srev-panel-center">
                      {Icon ? (
                        <div className="artly-srev-panel-icon" aria-hidden="true">
                          <Icon size={32} strokeWidth={1.65} />
                        </div>
                      ) : null}
                      <h3 className="artly-srev-panel-title">{item.title}</h3>
                      <p className="artly-srev-panel-desc">{item.description}</p>
                    </div>

                    {item.highlights && item.highlights.length > 0 ? (
                      <div className="artly-srev-panel-tags">
                        {item.highlights.map((tag) => (
                          <span key={tag} className="artly-srev-panel-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ScrollRevealContentA;
