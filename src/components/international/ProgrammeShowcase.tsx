"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";

type Programme = {
  key: string;
  title: string;
  serves: string;
  desc: string;
  icon: string;
  image: string;
  imageAlt: string;
  immersion?: boolean;
};

const CONTACT_URL = "/contact?type=international";

const PROGRAMMES: Programme[] = [
  {
    key: "student-exchange",
    title: "Student Exchange",
    serves: "Students",
    desc: "Semester or short-term study at a partner university abroad, with credit mapping, host-university support and student mentoring.",
    icon: "/images/services/icons/student-faculty-exchange.svg",
    image: "/images/hero/gnosis-global-education-beyond-borders.jpg",
    imageAlt:
      "A student holding books and a passport in front of a university building and a world map",
  },
  {
    key: "faculty-exchange",
    title: "Faculty Exchange",
    serves: "Faculty",
    desc: "Teaching visits, research collaborations, joint workshops and training abroad for faculty, aligned with department goals.",
    icon: "/images/services/icons/faculty-development.png",
    image: "/images/about/gnosis-global-faculty-development-workshop.jpg",
    imageAlt: "Faculty members collaborating around a table during a workshop",
  },
  {
    key: "immersion",
    title: "Immersion Programmes",
    serves: "Student cohorts, by department",
    desc: "7-day to 1-month department-specific university workshops, industry visits and cultural exchange for student cohorts.",
    icon: "/images/services/icons/global-immersion.png",
    image: "/images/hero/gnosis-global-colleges-collaborative-innovation.webp",
    imageAlt:
      "Students and faculty collaborating around a laptop in a bright campus workspace",
    immersion: true,
  },
  {
    key: "study-abroad",
    title: "Study Abroad",
    serves: "Students and parents",
    desc: "Course and university selection, application and admissions support, and German language training linked to Germany pathways.",
    icon: "/images/services/icons/study-abroad-language.svg",
    image: "/images/hero/gnosis-global-contact-header.webp",
    imageAlt: "A golden paper plane circling a connected globe",
  },
  {
    key: "internships",
    title: "Internships",
    serves: "Final-year students and placement cells",
    desc: "Structured overseas internship and placement pathways with international industry for final-year students and placement cells.",
    icon: "/images/services/icons/overseas-internships.svg",
    image: "/images/hero/gnosis-global-research-meets-innovation.jpg",
    imageAlt:
      "A researcher in a lab holding a tablet beside a world map and microscope",
  },
  {
    key: "mou-signing",
    title: "MoU Signing",
    serves: "Institutional leadership",
    desc: "Formal MoU signing between the institution and the international partner, with drafting support and documentation.",
    icon: "/images/services/icons/university-partnerships.png",
    image: "/images/hero/gnosis-global-connect-campus-world.jpg",
    imageAlt:
      "Two institutional leaders shaking hands on a university campus",
  },
];

const goldButton =
  "inline-flex items-center justify-center gap-2 rounded-xl gold-gradient-bg px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(6,27,71,0.18)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A7414]";

const ghostLink =
  "inline-flex items-center gap-1.5 rounded-sm px-1 py-2 text-sm font-semibold text-[#061b47] underline-offset-4 transition-colors hover:text-[#9A7414] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A7414]";

export default function ProgrammeShowcase() {
  const [activeKey, setActiveKey] = useState("immersion");
  const activeIndex = PROGRAMMES.findIndex((p) => p.key === activeKey);
  const active = PROGRAMMES[activeIndex];

  return (
    <div>
      {/* Programme tile grid */}
      <div className="overflow-hidden rounded-2xl border border-[#DFE3EA] bg-[#DFE3EA] shadow-xs">
        <div
          role="group"
          aria-label="International programmes"
          className="grid grid-cols-2 gap-px lg:grid-cols-3"
        >
          {PROGRAMMES.map((p) => {
            const on = p.key === activeKey;
            return (
              <button
                key={p.key}
                type="button"
                aria-pressed={on}
                onClick={() => setActiveKey(p.key)}
                className={`group flex flex-col items-center justify-center px-3 py-7 text-center transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#9A7414] sm:px-5 sm:py-10 ${
                  on
                    ? "bg-[#E6EFFC]"
                    : "bg-white hover:bg-[#E6EFFC]"
                }`}
              >
                <Image
                  src={p.icon}
                  alt=""
                  width={96}
                  height={96}
                  className="h-20 w-20 object-contain mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-2 sm:h-24 sm:w-24"
                />
                <span className="mt-3 max-w-[210px] font-display text-[15px] font-bold leading-snug text-[#061b47] sm:mt-3.5 sm:text-[17px]">
                  {p.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active programme detail */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-[#DFE3EA] bg-[#FAF8F2] shadow-xs">
        <div className="grid lg:grid-cols-[1.05fr_1fr]">
          <div className="relative min-h-[230px] overflow-hidden sm:min-h-[300px] lg:min-h-[360px]">
            {PROGRAMMES.map((p) => (
              <Image
                key={p.key}
                src={p.image}
                alt={p.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 52vw"
                aria-hidden={p.key !== activeKey}
                className={`object-cover transition-[opacity,transform] duration-700 ease-out ${
                  p.key === activeKey
                    ? "scale-100 opacity-100"
                    : "scale-[1.05] opacity-0"
                }`}
              />
            ))}
          </div>

          <div
            key={activeKey}
            className="gp-hero-rise flex flex-col justify-center p-6 sm:p-8 lg:p-10"
            style={{ animationDuration: "0.55s" }}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-lg border border-[#C9A227]/40 bg-white px-3 py-1 text-[11px] font-bold uppercase leading-relaxed tracking-[0.12em] text-[#7C5B0C]">
                For: {active.serves}
              </span>
              <span className="text-[11px] font-bold tracking-[0.18em] text-[#5A5346]/70">
                {String(activeIndex + 1).padStart(2, "0")} / 06
              </span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-[#061b47] sm:text-3xl">
              {active.title}
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#5A5346] sm:text-base">
              {active.desc}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              {active.immersion ? (
                <>
                  <a href="#immersion" className={goldButton}>
                    Explore the seven domains{" "}
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link href={CONTACT_URL} className={ghostLink}>
                    Plan your partnership{" "}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </>
              ) : (
                <Link href={CONTACT_URL} className={goldButton}>
                  Plan your partnership{" "}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
