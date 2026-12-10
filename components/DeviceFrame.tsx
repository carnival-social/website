"use client";

import { useState } from "react";

/**
 * iPhone 16 Pro Max frame (screen ratio 1320x2868) with Dynamic Island.
 * Drop real screenshots in /public/screenshots and pass `src`. If the file is
 * missing, a themed placeholder with `label` is shown instead.
 */
export function DeviceFrame({
  src,
  label,
  className = "",
}: {
  src?: string;
  label: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(!src);

  return (
    <div
      className={`relative aspect-[1320/2868] w-full rounded-[13%/6%] bg-[#2b2540] p-[2.2%] shadow-[0_40px_80px_-30px_#6d28d9aa,inset_0_0_0_2px_#4a3f73] ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[11.5%/5.3%] bg-bg">
        {failed ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-elevated via-surface to-bg px-6 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ferris-wheel.png" alt="" className="h-16 w-16 opacity-80" />
            <p className="font-script text-2xl text-ink">Carnival</p>
            <p className="text-xs text-ink-3">{label}</p>
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={label}
            className="h-full w-full object-cover"
            loading="lazy"
            onError={() => setFailed(true)}
          />
        )}
        <div className="absolute left-1/2 top-[1.6%] h-[3.2%] w-[28%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}
