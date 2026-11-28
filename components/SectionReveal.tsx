"use client";

import { useEffect, useRef, useState } from "react";

export function SectionReveal({
  id,
  dataSec,
  className = "",
  children,
}: {
  id?: string;
  dataSec?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      data-sec={dataSec}
      className={`${className} ${visible ? "in-view" : ""}`}
    >
      {children}
    </section>
  );
}