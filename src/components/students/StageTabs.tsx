"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import GoldIcon from "@/components/students/GoldIcons";
import type { GoldIconName } from "@/components/students/GoldIcons";
import { STUDENT_STAGES, COHORT_SUBSTAGES, STUDENT_FORM_URL } from "@/data/students";

const STAGE_ART: Record<string, string> = {
  idea: "/images/students/stage-tab-idea.png",
  cohort: "/images/students/stage-tab-cohort.png",
  funding: "/images/students/stage-tab-funding.png",
  career: "/images/students/stage-tab-career.png",
};

const SUB_ICONS: Record<string, GoldIconName> = {
  spark: "spark",
  build: "build",
  launch: "launch",
};

export default function StageTabs() {
  const [active, setActive] = useState(0);
  const stage = STUDENT_STAGES[active];

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next =
      e.key === "ArrowRight"
        ? (active + 1) % STUDENT_STAGES.length
        : (active - 1 + STUDENT_STAGES.length) % STUDENT_STAGES.length;
    setActive(next);
    document.getElementById(`stage-tab-${next}`)?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="The four student stages"
        onKeyDown={onKeyDown}
        className="grid grid-cols-2 gap-3 lg:grid-cols-4"
      >
        {STUDENT_STAGES.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.id}
              id={`stage-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`stage-panel-${i}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`group flex flex-col items-center gap-2 rounded-2xl border-2 px-3 py-3.5 text-center transition-all duration-200 lg:flex-row lg:gap-3 lg:px-4 lg:py-4 lg:text-left ${
                selected
                  ? "border-[#C9A227] bg-[#FBF6E6] shadow-[0_10px_24px_rgba(154,116,20,0.16)]"
                  : "border-[#E8DFC5] bg-white hover:border-[#C9A227]/70"
              }`}
            >
              <Image
                src={STAGE_ART[s.key]}
                alt=""
                width={160}
                height={150}
                className="h-14 w-14 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <span className="min-w-0">
                <span className="block text-[10px] font-bold tracking-[0.2em] text-[#9A7414]">
                  Stage {s.num}
                </span>
                <span className="block text-[13px] font-semibold leading-tight text-[#061b47] sm:text-sm">
                  {s.title}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`stage-panel-${active}`}
        role="tabpanel"
        aria-labelledby={`stage-tab-${active}`}
        className="mt-5 rounded-3xl border-2 border-[#E8DFC5] bg-white p-6 shadow-[0_14px_34px_rgba(6,27,71,0.08)] sm:p-9"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
          <div className="min-w-0">
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:gap-4">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#C9A227]/40 bg-[#FBF6E6] p-1 sm:h-20 sm:w-20">
                <Image
                  src={STAGE_ART[stage.key]}
                  alt=""
                  width={160}
                  height={150}
                  className="h-full w-full object-contain"
                />
              </span>
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A7414]">
                  Stage {stage.num}
                </div>
                <h3 className="break-words font-display text-2xl font-bold leading-tight text-[#061b47] sm:text-3xl">
                  {stage.title}
                </h3>
              </div>
            </div>

            <p className="mt-5 font-display text-xl font-bold text-[#7C5B0C] sm:text-2xl">
              {stage.heading}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5A5346] sm:text-base">
              {stage.description}
            </p>

            <p className="mt-5 inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#C9A227]/50 bg-[#FBF6E6] px-4 py-2.5 text-sm">
              <span className="font-semibold text-[#7C5B0C]">Join here if:</span>
              {stage.join}
            </p>

            <Link
              href={STUDENT_FORM_URL}
              className="mt-7 inline-flex items-center gap-2 rounded-xl gold-gradient-bg px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(154,116,20,0.25)] transition-all hover:-translate-y-0.5 sm:text-base"
            >
              {stage.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="min-w-0 space-y-5">
            <div className="rounded-2xl border border-[#E8DFC5] bg-[#FAF8F2] p-5">
              <h4 className="font-display text-lg font-bold text-[#061b47]">What you do</h4>
              <ul className="mt-3 space-y-2.5">
                {stage.whatYouDo.map((item) => (
                  <li key={item.text} className="flex gap-2.5 text-sm leading-relaxed text-[#2b2a26]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F3D82] text-white">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span>
                      {item.label ? (
                        <>
                          <strong className="text-[#0F3D82]">{item.label}:</strong> {item.text}
                        </>
                      ) : (
                        item.text
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {stage.key === "cohort" && (
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                {COHORT_SUBSTAGES.map((sub) => (
                  <div
                    key={sub.key}
                    className="rounded-2xl border border-[#C9A227]/45 bg-white p-2 text-center sm:p-3"
                    title={sub.text}
                  >
                    <GoldIcon name={SUB_ICONS[sub.key]} className="mx-auto h-9 w-9 text-[#C9A227] sm:h-11 sm:w-11" />
                    <div className="mt-1.5 font-display text-[13px] font-bold text-[#061b47] sm:text-base">
                      {sub.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-2xl border border-[#E8DFC5] bg-[#FAF8F2] p-5">
              <h4 className="mb-3 font-display text-lg font-bold text-[#061b47]">The process</h4>
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-2.5">
                {stage.process.map((step, i) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A227]/60 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E1B16] sm:text-[13px]">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F3D82] text-[10px] font-bold text-white">
                        {i + 1}
                      </span>
                      {step}
                    </span>
                    {i < stage.process.length - 1 && (
                      <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-[#C9A227]" />
                    )}
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-[#E8DFC5] bg-[#FAF8F2] p-5">
              <h4 className="font-display text-lg font-bold text-[#061b47]">What you leave with</h4>
              <ul className="mt-3 space-y-2.5">
                {stage.leaveWith.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[#2b2a26]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C9A227] text-white">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}