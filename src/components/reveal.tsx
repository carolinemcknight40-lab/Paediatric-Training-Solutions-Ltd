"use client";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
export function Reveal({ children, className, as = "div", delay = 0 }: { children: ReactNode; className?: string; as?: "div" | "figure"; delay?: number }) {
  const reduced = useReducedMotion();
  const Element = as === "figure" ? m.figure : m.div;
  return (
    <LazyMotion features={domAnimation}>
      <Element
        className={className}
        initial={false}
        whileInView={reduced ? undefined : { opacity: [0.9, 1], y: [7, 0] }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, delay, ease: "easeOut" }}
      >
        {children}
      </Element>
    </LazyMotion>
  );
}
