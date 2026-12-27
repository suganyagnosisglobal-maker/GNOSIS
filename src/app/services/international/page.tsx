import Link from "next/link";
import Image from "next/image";
import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import { ENGAGEMENT_STEPS } from "@/data/gnosis";
import CountUp from "@/components/CountUp";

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
    flag: "/images/flags/kr.svg",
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
    flag: "/images/flags/tw.svg",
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
    flag: "/images/flags/de.svg",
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
    flag: "/images/flags/th.svg",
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
    flag: "/images/flags/vn.svg",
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
    flag: "/images/flags/sg.svg",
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
    flag: "/images/flags/my.svg",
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
    icon: "/images/services/icons/intl/student-exchange.svg",
    desc: "Semester or short-term study at a partner university abroad, with credit mapping, host-university support and student mentoring.",
  },
  {
    title: "Faculty Exchange",
    icon: "/images/services/icons/intl/faculty-exchange.svg",
    desc: "Teaching visits, research collaborations, joint workshops and training abroad for faculty, aligned with department goals.",
  },
  {
    title: "Immersion Programs",
    icon: "/images/services/icons/intl/immersion-programs.svg",
    desc: "7-day to 1-month department-specific university workshops, industry visits and cultural exchange for student cohorts.",
  },
  {
    title: "Study Abroad",
    icon: "/images/services/icons/intl/study-abroad.svg",
    desc: "Course and university selection, application and admissions support, and German language training linked to Germany pathways.",
  },
  {
    title: "Internships",
    icon: "/images/services/icons/intl/internships.svg",
    desc: "Structured overseas internship and placement pathways with international industry for final-year students and placement cells.",
  },
  {
    title: "MoU Signing",
    icon: "/images/services/icons/intl/mou-signing.svg",
    desc: "Formal MoU signing between the institution and the international partner, with drafting support and documentation.",
  },
];

const FLOW_ICONS = [
  "/images/services/icons/intl/flow/discovery-meeting.svg",
  "/images/services/icons/intl/flow/tailored-proposal.svg",
  "/images/services/icons/intl/flow/partner-connection.svg",
  "/images/services/icons/intl/flow/delivery.svg",
  "/images/services/icons/intl/flow/follow-through.svg",
];

const HERO_STATS = [
  { value: "7", count: 7, label: "Active Countries" },
  {
    value: "157+",
    count: 157,
    suffix: "+",
    label: "Partner Universities & Industry",
  },
  { value: "Department-Wise", label: "Design" },
];

export default function InternationalPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#071A35] text-white">
        <div aria-hidden="true" className="absolute inset-0 hidden lg:block">
          <Image
            src="/images/hero/gnosis-global-global-partnerships-hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="gp-hero-image object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A35] via-[#071A35]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071A35] via-transparent to-[#071A35]/20" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7 xl:col-span-6 pt-12 pb-10 sm:pt-16 lg:py-20 lg:min-h-[540px] flex flex-col justify-center">
              <div
                className="gp-hero-rise inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#E8C77A] mb-5"
                style={{ animationDelay: "0.05s" }}
              >
                <span className="h-px w-8 bg-[#D6A640]" aria-hidden="true" />
                Our Services&nbsp;&nbsp;&bull;&nbsp;&nbsp;Global Partnerships
              </div>

              <h1 className="gp-hero-rise font-display text-[34px] leading-[1.08] sm:text-5xl lg:text-[56px] xl:text-[64px] font-bold tracking-tight" style={{ animationDelay: "0.15s" }}>
                <span className="block">Connecting Campuses</span>
                <span className="block">
                  With the World{" "}
                  <span className="gp-hero-shine gold-gradient-text">—</span>
                </span>
              </h1>

              <p
                className="gp-hero-rise mt-5 font-display text-xl sm:text-2xl lg:text-[28px] leading-snug font-semibold text-[#E8C77A]"
                style={{ animationDelay: "0.28s" }}
              >
                From First Conversation
                <br className="hidden sm:block" /> to Signed MoU.
              </p>

              <p
                className="gp-hero-rise mt-5 text-sm sm:text-base lg:text-[17px] text-white/80 leading-relaxed max-w-xl"
                style={{ animationDelay: "0.4s" }}
              >
                GNOSIS Global works with a vetted network of international
                partners tied up with 157+ universities and industry abroad
                across 7 countries.
              </p>

              <div
                className="gp-hero-rise mt-8 flex flex-wrap gap-3"
                style={{ animationDelay: "0.52s" }}
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl gold-gradient-bg text-white hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C77A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071A35]"
                >
                  Plan Your Partnership <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#global-network"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl border border-[#D6A640]/60 text-white hover:bg-[#D6A640]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C77A] transition-colors"
                >
                  Explore 7 Countries
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="relative lg:hidden">
          <Image
            src="/images/hero/gnosis-global-global-partnerships-hero.jpg"
            alt="Handshake between two international education leaders in front of a glowing world map, golden connection routes, university architecture and a city skyline"
            width={1392}
            height={752}
            priority
            sizes="(max-width: 1024px) 100vw"
            className="block w-full h-auto"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#071A35] to-transparent" />
        </div>

        <div className="relative border-t border-[#D6A640]/35 bg-[#071A35]/80 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-3">
              {HERO_STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`gp-hero-rise flex flex-col justify-center py-4 sm:py-6 min-w-0 ${
                    i > 0
                      ? "border-l border-[#D6A640]/30 pl-2.5 sm:pl-6 lg:pl-10"
                      : ""
                  }`}
                  style={{ animationDelay: `${0.65 + i * 0.12}s` }}
                >
                  <div className="font-display text-base sm:text-xl lg:text-2xl font-bold leading-tight text-white">
                    {stat.count !== undefined ? (
                      <CountUp value={stat.count} suffix={stat.suffix} />
                    ) : (
                      stat.value
                    )}
                  </div>
                  <div className="text-[9px] sm:text-xs uppercase tracking-[0.06em] sm:tracking-[0.14em] text-white/70 leading-[1.35]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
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
              Our 7 partner countries, mapped from India.
            </p>
            <figure className="clay-shadow mb-10 rounded-3xl border-2 border-[#0F3D82] bg-white p-2 sm:p-4 overflow-hidden">
              <Image
                src="/images/maps/gnosis-global-7-country-world-map-mobile.svg"
                alt="World map showing India and the 7 countries GNOSIS Global serves: Germany, South Korea, Taiwan, Vietnam, Malaysia, Thailand and Singapore"
                width={670}
                height={472}
                sizes="(max-width: 639px) 100vw, 1px"
                className="block sm:hidden w-full h-auto rounded-2xl"
              />
              <Image
                src="/images/maps/gnosis-global-7-country-world-map.svg"
                alt="World map showing India and the 7 countries GNOSIS Global serves: Germany, South Korea, Taiwan, Vietnam, Malaysia, Thailand and Singapore"
                width={1200}
                height={480}
                sizes="(max-width: 1280px) 100vw, 1216px"
                className="hidden sm:block w-full h-auto rounded-2xl"
              />
              <figcaption className="sr-only">
                GNOSIS Global serves 7 countries from India: Germany, South
                Korea, Taiwan, Vietnam, Malaysia, Thailand and Singapore.
              </figcaption>
            </figure>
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
              Six core programmes, planned department by department — never a
              generic trip.
            </p>
            <div className="clay-shadow border-2 border-[#0F3D82] rounded-2xl overflow-hidden bg-white max-w-5xl">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
                {INTL_PROGRAMS.map((p) => (
                  <div
                    key={p.title}
                    className="group flex flex-col items-center justify-center text-center px-2 sm:px-3 py-6 sm:py-8 border-r border-b border-[#C7D6F2] hover:bg-[#E6EFFC] transition-colors duration-200"
                  >
                    <div className="w-full max-w-[60px] sm:max-w-[72px] lg:max-w-[64px] xl:max-w-[76px] aspect-square mb-3 mx-auto flex items-center justify-center">
                      <Image
                        src={p.icon}
                        alt={p.title}
                        width={112}
                        height={112}
                        className="w-full h-full object-contain group-hover:-translate-y-2 transition-transform duration-300"
                      />
                    </div>
                    <span className="text-sm sm:text-[15px] font-semibold text-[#1E2433] group-hover:text-[#061b47] leading-snug max-w-[210px] transition-colors">
                      {p.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Process Flow */}
          <div className="clay-shadow bg-white border-2 border-[#1E1B16] rounded-3xl p-7 sm:p-9 mb-16">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              Process Flow
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16] mb-7">
              End-to-End International Delivery
            </h2>
            <ol className="flex flex-col lg:flex-row lg:items-stretch gap-5 lg:gap-3">
              {ENGAGEMENT_STEPS.map((s, idx) => {
                return (
                  <Fragment key={s.step}>
                    <li className="flex-1 min-w-0 flex flex-col items-center text-center gap-2">
                      <Image
                        src={FLOW_ICONS[idx]}
                        alt=""
                        width={80}
                        height={80}
                        className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
                      />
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
                  className="rounded-xl border-2 border-dashed border-[#C9A227] bg-white/70 px-4 py-5 text-center flex flex-col items-center"
                >
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#0F3D82] bg-white shadow-[0_4px_10px_rgba(11,46,107,0.18)] flex items-center justify-center mb-2.5">
                    <Image
                      src={c.flag}
                      alt={`${c.country} flag`}
                      width={56}
                      height={56}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="font-display text-base font-bold text-[#1E1B16]">
                    {c.country}
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A7414] mt-1">
                    {c.code}
                  </div>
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
