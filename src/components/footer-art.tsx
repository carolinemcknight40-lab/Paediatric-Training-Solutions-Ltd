"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import styles from "./footer.module.css";

export function FooterEnquiryOnInnerPages({ children }: { children: ReactNode }) {
  return usePathname() === "/" ? null : children;
}

export function FooterArt() {
  const art = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const element = art.current;
    if (!element || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.visible = "true";
      observer.disconnect();
    }, { threshold: 0.3 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <svg ref={art} className={styles.art} viewBox="0 0 600 300" aria-hidden="true" focusable="false">
      <path className={styles.lilacForm} d="M159 202c-13-71 66-137 181-139 115-3 213 41 215 106 3 67-76 118-189 126-113 7-195-30-207-93Z" />
      <path className={styles.lavenderForm} d="M193 82c43-55 151-67 239-21s120 114 69 160c-51 46-155 44-244 6S151 138 193 82Z" />
      <g className={styles.contours}>
        <path d="M9 233C129 237 113 49 285 50c146 1 152 190 311 133" />
        <path d="M37 265C157 263 149 75 292 79c123 3 156 189 304 137" />
      </g>
      <g className={styles.careIcon}>
        <path d="M309 131c-17-28-56-16-56 12 0 23 23 40 56 65 33-25 56-42 56-65 0-28-39-40-56-12Z" />
        <path pathLength="1" className={styles.pulse} d="M231 163h47l12-20 15 37 13-24 8 7h62" />
      </g>
      <g className={styles.trainingIcon}>
        <circle cx="448" cy="102" r="31" />
        <path d="M448 114c-8-7-15-8-20-7V91c8-1 15 1 20 6 5-5 12-7 20-6v16c-5-1-12 0-20 7Zm0-17v17" />
      </g>
      <g className={styles.careMark} fill="none" strokeLinecap="round">
        <path d="M181 111v22m-11-11h22M488 204v14m-7-7h14" />
        <circle cx="394" cy="222" r="5" />
      </g>
    </svg>
  );
}
