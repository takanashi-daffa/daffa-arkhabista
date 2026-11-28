"use client";

import { useState } from "react";

export function ProfilePhoto({
  src,
  alt,
  initials,
}: {
  src: string;
  alt: string;
  initials: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="reveal d2 relative mx-auto w-full max-w-[320px] lg:ml-auto lg:mr-0 lg:mt-8">
      <div className="absolute -bottom-4 -left-4 h-36 w-36 bg-matcha/90" />

      <div className="relative flex items-start gap-3">
        <div className="clip-reveal relative flex-1 border border-ink/15 bg-[#EAE4D3] p-2.5">
          <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden border border-stone bg-paper text-center">
            {!failed ? (
              <img
                src={src}
                alt={alt}
                loading="eager"
                onError={() => setFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <>
                <span className="font-serif text-4xl italic text-matcha">
                  {initials}
                </span>
                <p className="mt-2 font-mono text-[10px] text-ink/55">{src}</p>
              </>
            )}
          </div>
        </div>

        <span
          className="hidden pt-2 font-mono text-[10px] tracking-[0.22em] text-matcha sm:block"
          style={{ writingMode: "vertical-rl" }}
        >
          PORTRAIT · 2026
        </span>
      </div>
    </div>
  );
}