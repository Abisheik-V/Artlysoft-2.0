import { LazyMotion, domAnimation, m, useInView, useReducedMotion } from "motion/react";

const MOTION_COMPONENTS = {
  div: m.div,
  article: m.article,
  h2: m.h2,
  p: m.p,
  span: m.span,
};

const DEFAULT_VARIANTS = {
  visible: (i) => ({
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      delay: i * 0.12,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
  hidden: {
    filter: "blur(10px)",
    y: -16,
    opacity: 0,
  },
};

export function TimelineContent({
  children,
  animationNum = 0,
  timelineRef,
  customVariants = DEFAULT_VARIANTS,
  as = "div",
  className = "",
  ...rest
}) {
  const isInView = useInView(timelineRef, { once: true, amount: 0.12 });
  const prefersReduced = useReducedMotion();
  const MotionTag = MOTION_COMPONENTS[as] ?? m.div;

  if (prefersReduced) {
    const StaticTag = as;
    return (
      <StaticTag className={className} {...rest}>
        {children}
      </StaticTag>
    );
  }

  return (
    <LazyMotion features={domAnimation}>
      <MotionTag
        custom={animationNum}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={customVariants}
        className={className}
        {...rest}
      >
        {children}
      </MotionTag>
    </LazyMotion>
  );
}

export default TimelineContent;
