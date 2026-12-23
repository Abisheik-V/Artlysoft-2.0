import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { CheckCircle2 } from "lucide-react";

export function ScrollTimeline({ milestones = [], className = "" }) {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [progressValue, setProgressValue] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 68%", "end 72%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  });

  const scaleY = useTransform(smoothProgress, [0, 1], [0, 1]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    setProgressValue(latest);
  });

  const count = milestones.length || 1;

  return (
    <div
      ref={containerRef}
      className={`artly-stimeline-root ${className}`.trim()}
    >
      {/* Continuous Spine Track + Animated Progress Beam */}
      <div className="artly-stimeline-rail" aria-hidden="true">
        <div className="artly-stimeline-rail-bg" />
        <motion.div
          className="artly-stimeline-rail-fill"
          style={prefersReduced ? { scaleY: 1 } : { scaleY }}
        />
      </div>

      <ol className="artly-stimeline-list">
        {milestones.map((item, idx) => {
          const threshold = count <= 1 ? 0 : idx / (count - 1);
          const isReached =
            prefersReduced || progressValue >= Math.max(0, threshold - 0.14);
          const Icon = item.Icon;

          return (
            <li
              key={item.id}
              id={`milestone-${item.id}`}
              className={`artly-stimeline-item ${isReached ? "is-reached" : ""}`}
            >
              {/* Node Marker on Spine */}
              <div className="artly-stimeline-node-wrap" aria-hidden="true">
                <span className="artly-stimeline-node-halo" />
                <span className="artly-stimeline-node-dot">
                  {Icon ? <Icon size={15} strokeWidth={2.1} /> : null}
                </span>
              </div>

              {/* Left Sticky Year Column (Desktop) / Top Badge (Mobile) */}
              <div className="artly-stimeline-date-col">
                <div className="artly-stimeline-date-sticky">
                  <span className="artly-stimeline-date-pill">{item.date}</span>
                  {item.kicker ? (
                    <span className="artly-stimeline-date-kicker">
                      {item.kicker}
                    </span>
                  ) : null}
                </div>
              </div>

              {/* Right Milestone Card */}
              <motion.article
                className="artly-stimeline-card"
                initial={
                  prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="artly-stimeline-card-bar" aria-hidden="true" />
                <div className="artly-stimeline-card-head">
                  <span className="artly-stimeline-mobile-date">
                    {item.date}
                  </span>
                  <h2 className="artly-stimeline-card-title">{item.title}</h2>
                </div>

                <p className="artly-stimeline-card-desc">
                  {item.description}
                </p>

                {Array.isArray(item.highlights) && item.highlights.length > 0 ? (
                  <ul className="artly-stimeline-points">
                    {item.highlights.map((point) => (
                      <li key={point} className="artly-stimeline-point">
                        <CheckCircle2
                          size={16}
                          strokeWidth={2}
                          className="artly-stimeline-point-icon"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </motion.article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default ScrollTimeline;
