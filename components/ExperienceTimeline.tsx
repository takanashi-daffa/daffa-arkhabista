"use client";

import { useEffect, useRef, useState } from "react";
import type { ExperienceItem } from "@/data/experience";

export function ExperienceTimeline({ items }: { items: ExperienceItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lineHeight, setLineHeight] = useState(0);
  const [activeDots, setActiveDots] = useState<boolean[]>(
    items.map(() => false)
  );

  useEffect(() => {
    const updateTimeline = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (vh * 0.72 - rect.top) / (rect.height * 0.78))
      );
      setLineHeight(progress * 95);

      const stops = container.querySelectorAll("[data-stop]");
      const nextActive = Array.from(stops).map((stop) => {
        const sr = stop.getBoundingClientRect();
        return sr.top < vh * 0.65;
      });
      setActiveDots(nextActive);
    };

    updateTimeline();
    window.addEventListener("scroll", updateTimeline, { passive: true });
    return () => window.removeEventListener("scroll", updateTimeline);
  }, [items.length]);

  return (
    <div ref={containerRef} className="relative pl-10">
      <div className="absolute bottom-2 left-[7px] top-2 w-[2px] bg-stone" />
      <div
        className="absolute left-[7px] top-2 w-[2px] bg-matcha transition-[height] duration-150"
        style={{ height: `${lineHeight}%` }}
      />

      <div className="space-y-14">
        {items.map((item, idx) => {
          const lit = activeDots[idx];
          return (
            <article key={item.title} data-stop className="relative">
              <span
                className={`absolute -left-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-2 transition-colors duration-300 ${
                  lit
                    ? "border-vermilion bg-vermilion"
                    : "border-matcha bg-paper"
                }`}
              />
              <p
                className={`font-mono text-[11px] tracking-[0.14em] ${
                  item.isCurrent ? "text-vermilion" : "text-matcha"
                }`}
              >
                {item.eyebrow}
              </p>
              <h3 className="mt-1.5 text-xl font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-7 text-ink/75">
                {item.description}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}