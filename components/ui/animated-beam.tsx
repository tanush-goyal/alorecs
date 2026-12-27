"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useState, type RefObject } from "react";

type Ref = RefObject<HTMLElement | null>;

/** Draws a line once between the centers of two elements inside a container. */
export function AnimatedBeam({ containerRef, fromRef, toRef }: { containerRef: Ref; fromRef: Ref; toRef: Ref }) {
  const [path, setPath] = useState("");
  const seen = useInView(containerRef, { once: true, amount: 0.4 });
  const still = useReducedMotion();

  useEffect(() => {
    const box = containerRef.current;
    if (!box) return;
    const measure = () => {
      if (!fromRef.current || !toRef.current) return;
      const c = box.getBoundingClientRect();
      const point = (el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        return `${r.left - c.left + r.width / 2},${r.top - c.top + r.height / 2}`;
      };
      setPath(`M ${point(fromRef.current)} L ${point(toRef.current)}`);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [containerRef, fromRef, toRef]);

  if (!path) return null;
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible" fill="none">
      <motion.path
        d={path}
        className="stroke-plum"
        strokeWidth={2}
        initial={{ pathLength: still ? 1 : 0 }}
        animate={{ pathLength: seen || still ? 1 : 0 }}
        transition={{ duration: still ? 0 : 1.2, ease: "easeInOut" }}
      />
    </svg>
  );
}
