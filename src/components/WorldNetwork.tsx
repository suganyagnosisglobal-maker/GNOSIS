"use client";

import { useState } from "react";
import Link from "next/link";
import { Globe2, ArrowRight, CheckCircle2 } from "lucide-react";
import { INTERNATIONAL_COUNTRIES } from "@/data/gnosis";

export default function WorldNetwork({ compact = false }: { compact?: boolean }) {
  const [selected, setSelected] = useState(INTERNATIONAL_COUNTRIES[0]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
        {INTERNATIONAL_COUNTRIES.map((c) => {
          const active = selected.country === c.country;
          return (
            <button
              key={c.country}
              type="button"
              onClick={() => setSelected(c)}
              className={`text-left p-4 rounded-xl border transition-all ${
                active
                  ? "bg-[#FBF6E6] border-[#C9A227] shadow-sm"
                  : "bg-white border-[#E8DFC5] hover:border-[#C9A227]/60"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-white border border-[#E8DFC5] text-[#9A7414]">
                  {c.code}
                </span>
                <Globe2
                  className={`w-4 h-4 ${active ? "text-[#C9A227]" : "text-[#9A7414]/50"}`}
                />
              </div>
              <div className="font-display text-lg font-bold text-[#1E1B16]">
                {c.country}
              </div>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-5 bg-[#FAF8F2] border border-[#E8DFC5] rounded-2xl p-6 sm:p-7">
        <div className="text-xs font-semibold uppercase tracking-widest text-[#9A7414] mb-1">
          Active Corridor
        </div>
        <h3 className="font-display text-2xl font-bold text-[#1E1B16] mb-2">
          {selected.country}
        </h3>
        <p className="text-sm text-[#5A5346] mb-5 leading-relaxed">
          {selected.focus}
        </p>

        <div className="space-y-2.5 mb-6">
          {selected.highlights.map((h) => (
            <div key={h} className="flex items-center gap-2.5 text-sm text-[#1E1B16]">
              <CheckCircle2 className="w-4 h-4 text-[#C9A227] shrink-0" />
              <span>{h}</span>
            </div>
          ))}
        </div>

        <Link
          href={
            compact
              ? "/services/international"
              : `/contact?type=international&country=${encodeURIComponent(selected.country)}`
          }
          className="inline-flex items-center gap-2 gold-gradient-bg text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:opacity-95 transition-opacity"
        >
          {compact ? "Explore International Network" : `Scope ${selected.country} Programme`}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
