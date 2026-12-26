import Link from "next/link";
import Image from "next/image";
import { Fragment } from "react";
import {
  ArrowRight,
  BadgeCheck,
  FileText,
  Handshake,
  PlaneTakeoff,
  Search,
} from "lucide-react";
import { ENGAGEMENT_STEPS } from "@/data/gnosis";

export const metadata = {
  title: "Global Partnerships & International Programmes — GNOSIS Global",
  description:
    "Connect with 157+ international universities and industry partners across 7 countries: South Korea, Taiwan, Germany, Thailand, Vietnam, Singapore, and Malaysia. Student exchange, faculty exchange, immersions, study abroad and internships.",
};

// placeholder: partner university names are dummy AI/IoT-focused names until the confirmed partner list arrives. Replace with the final list.
const COUNTRIES = [
  {
    country: "South Korea",
    code: "KR",
    map: "/images/maps/gnosis-global-south-korea-map.jpg",
    focus: "University workshops, industry visits, cultural exchange, study-abroad admissions",
    universities: [
      "Seoul AI & Robotics University",
      "Busan IoT Institute of Technology",
      "HanRiver Data Science University",
    ],
  },
  {
    country: "Taiwan",
    code: "TW",
    map: "/images/maps/gnosis-global-taiwan-map.jpg",
    focus: "University partnerships and short-term student programmes",
    universities: [
      "Taipei AI & Semiconductor University",
      "Hsinchu Smart Systems Institute",
      "Kaohsiung IoT Technology University",
    ],
  },
  {
    country: "Germany",
    code: "DE",
    map: "/images/maps/gnosis-global-germany-map.jpg",
    focus: "MBA immersion, German language training, faculty exchange, MoUs",
    universities: [
      "Berlin Applied AI University",
      "Munich Industrial IoT Institute",
      "Stuttgart Robotics & Automation University",
    ],
  },
  {
    country: "Thailand",
    code: "TH",
    map: "/images/maps/gnosis-global-thailand-map.jpg",
    focus: "Overseas internships and department-wise student programmes",
    universities: [
      "Bangkok AI & Digital University",
      "Chiang Mai Smart Campus Institute",
      "Phuket IoT & Robotics College",
    ],
  },
  {
    country: "Vietnam",
    code: "VN",
    map: "/images/maps/gnosis-global-vietnam-map.jpg",
    focus: "Overseas internships and industry-linked student programmes",
    universities: [
      "Hanoi AI Technology University",
      "Ho Chi Minh IoT Engineering Institute",
      "Da Nang Smart Systems University",
    ],
  },
  {
    country: "Singapore",
    code: "SG",
    map: "/images/maps/gnosis-global-singapore-map.jpg",
    focus: "Custom academic and innovation programmes scoped on request",
    universities: [
      "Singapore AI & Data University",
      "Marina Bay IoT Institute",
      "Jurong Robotics & Smart City University",
    ],
  },
  {
    country: "Malaysia",
    code: "MY",
    map: "/images/maps/gnosis-global-malaysia-map.jpg",
    focus: "Custom university collaborations, conferences and workshops",
    universities: [
      "Kuala Lumpur AI University",
      "Penang IoT & Semiconductor Institute",
      "Johor Smart Systems University",
    ],
  },
];

const INTL_PROGRAMS = [
  {
    title: "Student Exchange",
    icon: "/images/services/icons/student-faculty-exchange.svg",
    desc: "Semester or short-term study at a partner university abroad, with credit mapping, host-university support and student mentoring.",
  },
  {
    title: "Faculty Exchange",
    icon: "/images/services/icons/faculty-development.png",
    desc: "Teaching visits, research collaborations, joint workshops and training abroad for faculty, aligned with department goals.",
  },
  {
    title: "Immersion Programs",
    icon: "/images/services/icons/global-immersion.png",
    desc: "7-day to 1-month department-specific university workshops, industry visits and cultural exchange for student cohorts.",
  },
  {
    title: "Study Abroad",
    icon: "/images/services/icons/study-abroad-language.svg",
    desc: "Course and university selection, application and admissions support, and German language training linked to Germany pathways.",
  },
  {
    title: "Internships",
    icon: "/images/services/icons/overseas-internships.svg",
    desc: "Structured overseas internship and placement pathways with international industry for final-year students and placement cells.",
  },
];

const FLOW_ICONS = [Search, FileText, Handshake, PlaneTakeoff, BadgeCheck];

const GALLERY = [
  {
    src: "/images/hero/gnosis-global-connect-campus-world.jpg",
    caption: "Connecting Campuses With the World",
  },
  {
    src: "/images/hero/gnosis-global-education-beyond-borders.jpg",
    caption: "Education Beyond Borders",
  },
  {
    src: "/images/hero/gnosis-global-research-meets-innovation.jpg",
    caption: "Research Meets Innovation",
  },
];

export default function InternationalPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      {/* Hero */}
      <section className="bg-white border-b border-[#E8DFC5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-2">
            Our Services &bull; Global Partnerships
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E1B16] max-w-3xl">
            Connecting Campuses With the World — From First Conversation to Signed MoU.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#5A5346] max-w-2xl">
            GNOSIS Global works with a vetted network of international partners
            tied up with 157+ universities and industry abroad across 7 countries.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold">
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#C9A227] text-[#7C5B0C]">
              7 Active Countries
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#C9A227] text-[#7C5B0C]">
              157+ Partner Universities &amp; Industry
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#C9A227] text-[#7C5B0C]">
              Department-Wise Design
            </span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Explore Our 7-Country Network */}
          <div id="global-network" className="scroll-mt-24 mb-16">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              Global Network
            </div>
            <h2 className="font-display text-3xl font-bold text-[#1E1B16] mb-3">
              Explore Our 7-Country Network
            </h2>
            <p className="text-sm sm:text-base text-[#5A5346] mb-8 max-w-2xl">
              Select a country to see the programmes we can arrange and the
              partner universities in that corridor.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {COUNTRIES.map((c) => (
                <div
                  key={c.country}
                  className="clay-shadow bg-white border-2 border-[#C9A227] rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[3/4] w-full bg-[#F5F0E6] overflow-hidden border-b-2 border-[#C9A227]">
                    <Image
                      src={c.map}
                      alt={`${c.country} map`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 text-[11px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-white border border-[#C9A227] text-[#9A7414]">
                      {c.code}
                    </span>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-display text-xl font-bold text-[#1E1B16] mb-1.5">
                      {c.country}
                    </h3>
                    <p className="text-xs text-[#5A5346] leading-relaxed mb-4">
                      {c.focus}
                    </p>
                    <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-1.5">
                      Partner Universities
                    </div>
                    <ul className="space-y-1.5 mb-5">
                      {c.universities.map((u) => (
                        <li
                          key={u}
                          className="flex items-start gap-1.5 text-xs font-semibold text-[#1E1B16] leading-snug"
                        >
                          <span className="text-[#C9A227]">•</span>
                          <span>{u}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/contact?type=international&country=${encodeURIComponent(c.country)}`}
                      className="mt-auto inline-flex items-center justify-center gap-1.5 gold-gradient-bg text-white text-xs font-semibold px-4 py-2.5 rounded-lg hover:opacity-95"
                    >
                      Scope {c.country} Programme <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}

              {/* Coming-soon tile to keep the grid balanced */}
              <Link
                href="#partner-map"
                className="rounded-2xl border-2 border-dashed border-[#C9A227] bg-[#FBF6E6] p-6 flex flex-col items-center justify-center text-center min-h-[280px] hover:bg-[#F5E9D3] transition-colors"
              >
                <div className="font-display text-5xl font-bold text-[#C9A227] mb-2">
                  150+
                </div>
                <div className="font-display text-lg font-bold text-[#1E1B16] mb-1">
                  Partner Universities
                </div>
                <p className="text-xs text-[#5A5346] mb-4">
                  Global Partnerships Map — Coming Soon
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A7414]">
                  View map space <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </div>

          {/* 5 Core Programmes (stacked) */}
          <div className="mb-16">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              Deliverables
            </div>
            <h2 className="font-display text-3xl font-bold text-[#1E1B16] mb-3">
              International Programmes We Deliver
            </h2>
            <p className="text-sm sm:text-base text-[#5A5346] mb-8 max-w-2xl">
              Five core programmes, planned department by department — never a
              generic trip.
            </p>
            <div className="space-y-6 max-w-5xl">
              {INTL_PROGRAMS.map((p, idx) => (
                <div
                  key={p.title}
                  className="clay-shadow bg-white border-2 border-[#C9A227] rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-7"
                >
                  <div className="shrink-0 w-24 h-24 rounded-2xl bg-[#F5E9D3] border-2 border-[#C9A227] shadow-[inset_3px_3px_7px_rgba(255,255,255,0.95),inset_-3px_-3px_7px_rgba(176,144,92,0.38)] flex items-center justify-center">
                    <Image
                      src={p.icon}
                      alt=""
                      width={80}
                      height={80}
                      className="w-16 h-16 object-contain mix-blend-multiply"
                    />
                  </div>
                  <div className="text-center sm:text-left">
                    <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-1">
                      Programme 0{idx + 1}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#1E1B16] mb-2">
                      {p.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#5A5346] leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Process Flow */}
          <div className="clay-shadow bg-white border-2 border-[#C9A227] rounded-3xl p-7 sm:p-9 mb-16">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              Process Flow
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16] mb-7">
              End-to-End International Delivery
            </h2>
            <ol className="flex flex-col lg:flex-row lg:items-stretch gap-5 lg:gap-3">
              {ENGAGEMENT_STEPS.map((s, idx) => {
                const Icon = FLOW_ICONS[idx];
                return (
                  <Fragment key={s.step}>
                    <li className="flex-1 min-w-0 flex flex-col items-center text-center gap-2">
                      <div className="w-16 h-16 rounded-full bg-[#F5E9D3] border-2 border-[#C9A227] shadow-[inset_3px_3px_7px_rgba(255,255,255,0.95),inset_-3px_-3px_7px_rgba(176,144,92,0.38),0_6px_14px_rgba(154,116,20,0.2)] flex items-center justify-center text-[#9A7414]">
                        <Icon className="w-7 h-7" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A7414]">
                        Step {s.step}
                      </span>
                      <span className="font-display text-base font-bold text-[#1E1B16] leading-snug">
                        {s.title}
                      </span>
                      <p className="text-xs text-[#5A5346] leading-relaxed max-w-[210px]">
                        {s.detail}
                      </p>
                    </li>
                    {idx < ENGAGEMENT_STEPS.length - 1 && (
                      <li
                        aria-hidden="true"
                        className="flex items-center justify-center text-[#C9A227] shrink-0"
                      >
                        <ArrowRight className="w-6 h-6 rotate-90 lg:rotate-0" />
                      </li>
                    )}
                  </Fragment>
                );
              })}
            </ol>
          </div>

          {/* Partner Universities Map Placeholder */}
          <div
            id="partner-map"
            className="clay-shadow scroll-mt-24 bg-[#FBF6E6] border-2 border-[#C9A227] rounded-3xl p-8 sm:p-10 mb-16"
          >
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              Partner Domains &bull; Universities &amp; Industry
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1B16] mb-3">
              Global Partnerships Map Starts Here — Coming Soon
            </h2>
            <p className="text-sm sm:text-base text-[#5A5346] max-w-3xl mb-8 leading-relaxed">
              This space is reserved for the full map of 150+ partner
              universities and industry partners across our 7 countries. The
              confirmed university list will be mapped here, country by country.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {COUNTRIES.map((c) => (
                <div
                  key={c.country}
                  className="rounded-xl border-2 border-dashed border-[#C9A227] bg-white/70 px-4 py-5 text-center"
                >
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-1">
                    {c.code}
                  </div>
                  <div className="font-display text-base font-bold text-[#1E1B16]">
                    {c.country}
                  </div>
                  <div className="text-xs text-[#5A5346] mt-1">Map space ready</div>
                </div>
              ))}
              <div className="rounded-xl border-2 border-dashed border-[#C9A227] bg-[#F5E9D3] px-4 py-5 text-center flex flex-col items-center justify-center">
                <div className="font-display text-2xl font-bold text-[#C9A227] leading-none">
                  150+
                </div>
                <div className="text-xs font-semibold text-[#7C5B0C] mt-1">
                  Universities
                </div>
              </div>
            </div>
          </div>

          {/* Photo Gallery */}
          <div className="mb-16">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              Photo Gallery
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16] mb-6">
              Programmes, Delegations &amp; MoU Signings
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {GALLERY.map((photo) => (
                <div
                  key={photo.src}
                  className="clay-shadow relative aspect-[4/3] overflow-hidden rounded-2xl border-2 border-[#C9A227] bg-[#FAF8F2]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    className="object-cover"
                    sizes="(min-width: 640px) 33vw, 100vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 py-3">
                    <span className="text-xs font-semibold text-white">{photo.caption}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact?type=international"
              className="inline-flex items-center gap-2 gold-gradient-bg text-white font-semibold px-6 py-3.5 rounded-xl hover:opacity-95"
            >
              Plan an International Programme <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
