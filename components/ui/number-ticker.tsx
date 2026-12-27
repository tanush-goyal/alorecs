"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/** Counts up once when first seen. The finished value is in the page before that. */
export function NumberTicker({ value, format }: { value: number; format: (n: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const still = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!seen || still || !el) return;
    const finish = () => void (el.textContent = format(value));
    const run = animate(0, value, {
      duration: 1,
      ease: "easeOut",
      onUpdate: (n) => void (el.textContent = format(Math.round(n))),
      onComplete: finish,
    });
    return () => {
      run.stop();
      finish();
    };
  }, [seen, still, value, format]);

  return (
    <>
      <span className="sr-only">{format(value)}</span>
      <span ref={ref} aria-hidden>
        {format(value)}
      </span>
    </>
  );
}
