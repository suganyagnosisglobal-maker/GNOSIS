"use client";

import { useEffect, useRef, useState } from "react";

interface MetricCounterProps {
  value: number;
  suffix?: string;
  label: string;
  minimal?: boolean;
}

export default function MetricCounter({
  value,
  suffix = "",
  label,
  minimal = false,
}: MetricCounterProps) {
  const [display, setDisplay] = useState(value);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          const duration = 900;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(eased * value));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  if (minimal) {
    return (
      <div
        ref={ref}
        className="px-2 py-2.5 sm:px-3 sm:py-4 text-center border-r border-b lg:border-b-0 border-[#C9A227]/25 last:border-r-0"
      >
        <div className="font-display text-lg sm:text-2xl lg:text-[32px] font-bold text-[#7C5B0C] leading-tight drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]">
          {display.toLocaleString("en-IN")}
          {suffix}
        </div>
        <div className="mt-0.5 text-[10px] sm:text-xs font-semibold text-[#1E1B16] leading-tight drop-shadow-[0_1px_4px_rgba(255,255,255,0.9)]">
          {label}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="bg-white border border-[#E8DFC5] rounded-xl p-5 text-center shadow-xs hover:border-[#C9A227] transition-colors"
    >
      <div className="font-display text-3xl sm:text-4xl font-bold text-[#9A7414]">
        {display.toLocaleString("en-IN")}
        {suffix}
      </div>
      <div className="mt-1.5 text-xs sm:text-sm text-[#5A5346] leading-snug">
        {label}
      </div>
    </div>
  );
}
