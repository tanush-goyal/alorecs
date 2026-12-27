"use client";

import { BarChart01, Folder, MessageTextSquare01 } from "@untitledui/icons";
import { useRef } from "react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { steps } from "@/lib/content";

const icons = [MessageTextSquare01, Folder, BarChart01];

export function Steps() {
  const list = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLSpanElement>(null);
  const last = useRef<HTMLSpanElement>(null);
  const refs = [first, undefined, last];

  return (
    <section id="how-it-works" aria-labelledby="steps-heading" className="band bg-blossom">
      <div className="wrap">
        <h2 id="steps-heading" className="text-section">
          {steps.heading}
        </h2>
        <div ref={list} className="relative mt-10">
          <AnimatedBeam containerRef={list} fromRef={first} toRef={last} />
          <ol className="relative grid gap-10 lg:grid-cols-3 lg:gap-18">
            {steps.items.map((step, i) => {
              const Icon = icons[i];
              return (
                <li key={step.title} className="flex gap-[20px] lg:flex-col">
                  <span ref={refs[i]} className="grid size-[72px] shrink-0 place-items-center rounded-full bg-white">
                    <Icon aria-hidden className="size-[32px]" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-item">
                      {i + 1}. {step.title}
                    </h3>
                    <p className="mt-2 max-w-[36ch] text-body">{step.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
