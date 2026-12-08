"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../../lib/utils";

/**
 * Framer Motion wrapper that fades/slides its children in on scroll.
 * Black-box: only props, no internal coupling.
 */
export default function AnimatedSection({
  children,
  className,
  delay = 0,
  y = 24,
  as = "div",
  once = true,
  ...props
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      className={cn(className)}
      initial={reduce ? false : { opacity: 1, y: Math.min(y, 12) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
