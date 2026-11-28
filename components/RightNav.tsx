"use client";

import { useEffect, useState } from "react";

const navItems = [
  { id: "profile", label: "Profile" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function RightNav() {
  const [activeId, setActiveId] = useState<string>("profile");

  useEffect(() => {
    const sections = document.querySelectorAll("[data-sec]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-sec");
            if (id) setActiveId(id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const isDark = activeId === "contact";

  return (
    <>
      {/* Desktop Right Floating Capsule Navigation */}
      <nav
        aria-label="Section navigation"
        className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-end gap-2.5 lg:flex xl:right-8"
      >
        {navItems.map((item) => {
          const active = activeId === item.id;

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`flex w-[148px] items-center justify-between rounded-full border px-4 py-2.5 font-mono text-xs font-medium tracking-[0.08em] transition-all duration-200 hover:-translate-x-0.5 hover:scale-[1.03] ${
                active
                  ? "border-matcha bg-matcha text-paper shadow-sm"
                  : isDark
                    ? "border-paper/20 bg-darkSurface/90 text-paper/80 backdrop-blur-xs hover:border-softMatcha hover:text-paper"
                    : "border-stone bg-[#EAE4D3]/90 text-ink/80 backdrop-blur-xs hover:border-matcha hover:text-ink"
              }`}
            >
              <span>{item.label}</span>
              <span
                className={`rounded-full transition-colors ${
                  active
                    ? "h-2 w-2 bg-vermilion"
                    : isDark
                      ? "h-1.5 w-1.5 bg-softMatcha/40"
                      : "h-1.5 w-1.5 bg-matcha/40"
                }`}
              />
            </a>
          );
        })}
      </nav>

      {/* Mobile Compact Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-stone bg-paper/95 px-2 py-1.5 shadow-md backdrop-blur-md lg:hidden"
      >
        {navItems.map((item) => {
          const active = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                active ? "bg-matcha text-paper" : "text-ink/65"
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </>
  );
}