"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { DESTINATIONS } from "@/data/international";

const CONTACT_URL = "/contact?type=international";

// World map art: 1200x480 path data translated by (80, 30) inside a 1360x540 canvas.
const MAP_OX = 80;
const MAP_OY = 30;
const MAP_W = 1360;
const MAP_H = 540;

// Origin sits on India; destination pins are callout positions linked to country dots by leader lines in the SVG.
const INDIA: [number, number] = [863, 205.7];

const PINS: Record<string, [number, number]> = {
  DE: [614.7, 42],
  KR: [1048, 48],
  TW: [1121.3, 176],
  VN: [1114, 258],
  MY: [1103, 344],
  TH: [846.7, 318],
  SG: [958, 400],
};

function pinPosition([x, y]: [number, number]) {
  return {
    left: `${((x + MAP_OX) / MAP_W) * 100}%`,
    top: `${((y + MAP_OY) / MAP_H) * 100}%`,
  };
}

export default function CountryExplorer() {
  const [activeCode, setActiveCode] = useState(DESTINATIONS[0].code);
  const activeIndex = DESTINATIONS.findIndex((d) => d.code === activeCode);
  const active = DESTINATIONS[activeIndex];

  return (
    <div>
      {/* Accessible destination switcher */}
      <div
        role="group"
        aria-label="Choose a destination"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
      >
        {DESTINATIONS.map((d) => {
          const on = d.code === activeCode;
          return (
            <button
              key={d.code}
              type="button"
              aria-pressed={on}
              onClick={() => setActiveCode(d.code)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227] ${
                on
                  ? "border-[#061b47] bg-[#061b47] text-white shadow-[0_10px_24px_rgba(6,27,71,0.25)]"
                  : "border-[#E0D5B8] bg-white text-[#061b47] hover:border-[#C9A227] hover:bg-[#FBF6E6]"
              }`}
            >
              <Image
                src={d.flag}
                alt=""
                width={24}
                height={16}
                className="h-4 w-6 rounded-[2px] object-cover ring-1 ring-black/10"
              />
              {d.country}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {active.country}
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Map stage + guidance */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-[28px] border border-[#C9A227]/30 bg-[#041635] p-4 shadow-[0_30px_60px_rgba(6,27,71,0.25)] sm:p-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_18%,rgba(201,162,39,0.28),transparent_58%)]"
            />
            <div className="relative aspect-[1360/540] w-full">
              <Image
                src="/images/international/world-map-gold.svg"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-contain"
              />

              {/* Origin: India */}
              <div
                aria-hidden="true"
                style={pinPosition(INDIA)}
                className="pointer-events-none absolute hidden -translate-x-1/2 -translate-y-1/2 sm:block"
              >
                <span className="block h-3 w-3 rounded-full bg-[#F7E3A8] shadow-[0_0_0_4px_rgba(247,227,168,0.22),0_0_18px_4px_rgba(229,193,88,0.65)]" />
                <span className="absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.18em] text-[#F7E3A8]">
                  India
                </span>
              </div>

              {/* Destination pins */}
              {DESTINATIONS.map((d) => {
                const on = d.code === activeCode;
                const coords = PINS[d.code];
                if (!coords) return null;
                return (
                  <button
                    key={d.code}
                    type="button"
                    onClick={() => setActiveCode(d.code)}
                    aria-label={`Show ${d.country}`}
                    aria-pressed={on}
                    title={d.country}
                    style={pinPosition(coords)}
                    className={`absolute hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 bg-[#FBF6E6] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158] sm:flex ${
                      on
                        ? "z-10 scale-110 border-[#E5C158] shadow-[0_0_0_5px_rgba(229,193,88,0.28),0_0_26px_rgba(229,193,88,0.7)]"
                        : "border-white/75 hover:scale-110 hover:border-[#E5C158]"
                    }`}
                  >
                    <Image
                      src={d.flag}
                      alt=""
                      width={26}
                      height={18}
                      className="h-[17px] w-[25px] rounded-[2px] object-cover"
                    />
                  </button>
                );
              })}
            </div>

            <div className="relative mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E5C158]">
                157+ partners · 7 countries
              </span>
              <span className="hidden text-xs text-white/55 sm:inline">
                Select a flag to explore
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#E8DFC5] bg-[#FBF6E6] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-display text-lg font-bold text-[#061b47]">
                Not sure which country fits?
              </div>
              <p className="mt-1 text-sm leading-relaxed text-[#5A5346]">
                Tell us your department and goals. We will propose the
                destination, partner and programme.
              </p>
            </div>
            <Link
              href={CONTACT_URL}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-sm text-sm font-semibold text-[#7C5B0C] transition-colors hover:text-[#061b47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227] sm:self-auto"
            >
              Ask us <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Destination detail */}
        <div className="overflow-hidden rounded-[28px] border border-[#E0D5B8] bg-white shadow-[0_24px_60px_rgba(6,27,71,0.1)] lg:col-span-5">
          <div
            key={active.code}
            className="gp-hero-rise flex h-full flex-col"
            style={{ animationDuration: "0.5s" }}
          >
            <div className="relative overflow-hidden bg-[linear-gradient(150deg,#0A2D63_0%,#041635_58%,#06224A_100%)] px-5 pb-5 pt-6 sm:px-6 sm:pb-6 sm:pt-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(229,193,88,0.28),transparent_58%)]"
              />
              <div className="relative flex items-center gap-4 sm:gap-5">
                <span className="relative block aspect-[3/2] w-28 shrink-0 overflow-hidden rounded-xl border-2 border-[#E5C158] bg-[#FBF6E6] shadow-[0_16px_34px_rgba(0,0,0,0.4)] sm:w-32 xl:w-36">
                  <Image
                    src={active.flag}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 112px, (max-width: 1279px) 144px, 162px"
                    className="object-cover"
                  />
                </span>
                <div className="min-w-0">
                  <div className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.15em] text-[#E5C158] xl:tracking-[0.18em]">
                    Destination {String(activeIndex + 1).padStart(2, "0")} / 07
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                    {active.country}
                  </h3>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="text-sm leading-relaxed text-[#4A443A] sm:text-base">
                {active.focus}
              </p>
              <ul className="mt-4 space-y-2.5">
                {active.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-sm font-semibold text-[#061b47]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FBF6E6] text-[#9A7414] ring-1 ring-[#EFE6CF]">
                      <Check
                        className="h-3 w-3"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-5">
                <Link
                  href={CONTACT_URL}
                  className="inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-[#7C5B0C] transition-colors hover:text-[#061b47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]"
                >
                  Plan a programme in {active.country}{" "}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
