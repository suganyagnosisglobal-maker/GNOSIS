"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  GraduationCap,
  Building2,
  Presentation,
  Mic,
  Globe2,
} from "lucide-react";
import { IMPACT_METRICS } from "@/data/gnosis";

const METRIC_ICONS = [
  CalendarClock,
  GraduationCap,
  Building2,
  Presentation,
  Mic,
  Globe2,
];

const SLIDES = [
  {
    src: "/images/hero/gnosis-global-connect-campus-world.jpg",
    alt: "Connect Your Campus to the World — International university partnerships and academic exchanges",
    line1: "Connect Your Campus",
    highlight: "to the World.",
    subtitle: "International university partnerships and academic exchanges.",
  },
  {
    src: "/images/hero/gnosis-global-building-stronger-institutions.jpg",
    alt: "Building Stronger Institutions — Strategic guidance for institutional growth, research, innovation and global excellence",
    line1: "Building Stronger",
    highlight: "Institutions",
    subtitle:
      "Strategic guidance for institutional growth, research, innovation and global excellence.",
  },
  {
    src: "/images/hero/gnosis-global-research-meets-innovation.jpg",
    alt: "Where Research Meets Innovation — Empowering research ecosystems, innovation and institutional incubation capabilities",
    line1: "Where Research",
    highlight: "Meets Innovation",
    subtitle:
      "Empowering research ecosystems, innovation and institutional incubation capabilities.",
  },
  {
    src: "/images/hero/gnosis-global-education-beyond-borders.jpg",
    alt: "Take Education Beyond Borders — Global immersion, student exchanges and international academic experiences",
    line1: "Take Education",
    highlight: "Beyond Borders",
    subtitle:
      "Global immersion, student exchanges and international academic experiences start here.",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const id = setInterval(next, 3500);
    return () => clearInterval(id);
  }, [index, next]);

  return (
    <section
      className="relative w-full bg-white"
      aria-label="GNOSIS Global Highlights"
    >
      {/* True Full-Width Edge-to-Edge Widescreen Hero Stage */}
      <div className="relative w-full min-h-[500px] sm:min-h-[560px] lg:min-h-[640px] xl:min-h-[600px] overflow-hidden bg-[#061b47]">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              i === index ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Crisp Full-Bleed 16:9 Background Photo */}
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="100vw"
              className="object-cover object-[82%_center] xl:object-center"
              priority={i === 0}
            />

            {/* Bottom scrim keeps the caption readable below the subject on mobile and tablet */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_top,#03102B_0%,rgba(3,16,43,0.97)_28%,rgba(3,16,43,0.88)_46%,rgba(3,16,43,0.7)_56%,rgba(3,16,43,0.35)_66%,rgba(3,16,43,0.1)_78%,rgba(3,16,43,0)_100%)] xl:hidden"
            />

            {/* Editorial Headline + Accent Bar + Pill Subtitle */}
            <div className="relative z-10 max-w-7xl mx-auto px-14 sm:px-20 h-full flex items-end xl:items-center pb-20 sm:pb-24 xl:pb-16">
              <div className="max-w-xl sm:max-w-2xl space-y-4 drop-shadow-[0_2px_12px_rgba(4,22,59,0.65)]">
                <h1 className="font-display text-3xl sm:text-5xl lg:text-[58px] font-bold text-white leading-[1.08] tracking-tight">
                  {slide.line1}{" "}
                  <span className="block text-[#E5C158]">{slide.highlight}</span>
                </h1>

                {/* Split Gold & White Accent Line (matching reference) */}
                <div className="flex items-center max-w-xs">
                  <span className="h-1 w-24 bg-[#C9A227] rounded-l-full" />
                  <span className="h-[3px] flex-1 bg-white/85 rounded-r-full" />
                </div>

                {/* Pill Subtitle Banner (matching reference) */}
                <div className="inline-block bg-[#9A7414] border border-[#E5C158]/50 text-white text-sm sm:text-base font-medium px-5 py-2.5 rounded-full shadow-md max-w-lg leading-snug">
                  {slide.subtitle}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Left / Right Circular White Arrow Buttons */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white text-[#061b47] shadow-lg flex items-center justify-center hover:bg-[#FBF6E6] hover:text-[#9A7414] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white text-[#061b47] shadow-lg flex items-center justify-center hover:bg-[#FBF6E6] hover:text-[#9A7414] transition-colors cursor-pointer"
        >
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Bottom Indicator Dots */}
        <div className="absolute bottom-14 sm:bottom-16 inset-x-0 z-20 flex items-center justify-center gap-2">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === index
                  ? "w-7 bg-[#E5C158]"
                  : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Overlapping Interactive Rounded-Pill White & Gold Stats Bar */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12 pb-6">
        <div className="bg-white border-2 border-[#C9A227] rounded-3xl sm:rounded-full shadow-xl px-5 py-5 sm:px-10 sm:py-6 max-[350px]:px-4">
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-y-5 gap-x-4">
            {IMPACT_METRICS.map((m, i) => {
              const Icon = METRIC_ICONS[i] ?? Globe2;
              return (
                <div
                  key={m.label}
                  className="group flex items-center gap-3 max-[350px]:gap-2 text-left transition-transform duration-200 hover:-translate-y-0.5 cursor-default"
                >
                  <div className="relative shrink-0 w-12 h-12 sm:w-[52px] sm:h-[52px] max-[350px]:w-10 max-[350px]:h-10 rounded-2xl bg-[#F5E9D3] shadow-[inset_3px_3px_7px_rgba(255,255,255,0.95),inset_-3px_-3px_7px_rgba(176,144,92,0.38),0_6px_14px_rgba(154,116,20,0.18)] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6 max-[350px]:w-5 max-[350px]:h-5 text-[#7C5B0C] group-hover:text-[#061b47] transition-colors stroke-[1.75]" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-xl sm:text-2xl font-bold text-[#9A7414] leading-none">
                      {m.value.toLocaleString("en-IN")}
                      {m.suffix}
                    </div>
                    <div className="mt-1 text-[10px] sm:text-[11px] text-[#1E1B16] font-medium leading-tight">
                      {m.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
