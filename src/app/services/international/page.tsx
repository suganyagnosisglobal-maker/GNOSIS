import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  ChevronDown,
  Clock,
  FileDown,
  Globe2,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import CountUp from "@/components/CountUp";
import RevealProvider from "@/components/students/RevealProvider";
import CountryExplorer from "@/components/international/CountryExplorer";
import ProgrammeShowcase from "@/components/international/ProgrammeShowcase";
import { DIFFERENTIATORS, ENGAGEMENT_STEPS, SITE_CONFIG } from "@/data/gnosis";
import { DESTINATIONS } from "@/data/international";

export const metadata: Metadata = {
  title: "Global Partnerships & Immersion Programmes — GNOSIS Global",
  description:
    "157+ university and industry partners across 7 countries — South Korea, Taiwan, Germany, Thailand, Vietnam, Singapore and Malaysia. Student and faculty exchange, MoUs, internships, and department-wise immersion programmes in AI & DS, Cybersecurity, Computer Science, IT, ECE, EEE and Semiconductors.",
};

const CONTACT_URL = "/contact?type=international";

const CONTACT = {
  phone: SITE_CONFIG.phone,
  phoneHref: `tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`,
  whatsappHref: `https://wa.me/${SITE_CONFIG.whatsapp}`,
  email: SITE_CONFIG.email,
  location: SITE_CONFIG.location,
};

const HERO_STATS = [
  { count: 7, suffix: "", label: "Countries" },
  { count: 157, suffix: "+", label: "University & industry partners" },
  { count: 7, suffix: "", label: "Immersion domains" },
  { count: 13, suffix: "+", label: "Years in education & innovation" },
];

const IMMERSION_PARTS: { icon: LucideIcon; title: string; detail: string }[] =
  [
    {
      icon: GraduationCap,
      title: "University workshops",
      detail: "Department-specific sessions at the partner campus.",
    },
    {
      icon: Building2,
      title: "Industry visits",
      detail: "See how the sector works abroad, up close.",
    },
    {
      icon: Globe2,
      title: "Cultural exchange",
      detail: "Campus life, local culture and peer connections.",
    },
    {
      icon: Clock,
      title: "7 days to 1 month",
      detail: "Flexible duration for student cohorts.",
    },
  ];

const IMMERSION_DOMAINS: {
  slug: string;
  name: string;
  full?: string;
  icon: string;
  desc: string;
}[] = [
  {
    slug: "ai-ds",
    name: "AI & DS",
    full: "Artificial Intelligence & Data Science",
    icon: "/images/services/icons/intl/domains/ai-ds.webp",
    desc: "Machine learning, data engineering and applied AI labs, with industry visits to see how models are built and deployed.",
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    icon: "/images/services/icons/intl/domains/cybersecurity.webp",
    desc: "Threat analysis, network defence and security operations, with visits to teams protecting live systems.",
  },
  {
    slug: "computer-science",
    name: "Computer Science",
    icon: "/images/services/icons/intl/domains/computer-science.webp",
    desc: "Software engineering, algorithms, cloud and application development, with visits to product and engineering teams.",
  },
  {
    slug: "information-technology",
    name: "IT",
    full: "Information Technology",
    icon: "/images/services/icons/intl/domains/information-technology.webp",
    desc: "Networks, cloud infrastructure, databases and IT operations, with visits to enterprise technology teams.",
  },
  {
    slug: "ece",
    name: "ECE",
    full: "Electronics & Communication Engineering",
    icon: "/images/services/icons/intl/domains/ece.webp",
    desc: "Embedded systems, VLSI, signal processing, communication and IoT labs, with visits to electronics manufacturers.",
  },
  {
    slug: "eee",
    name: "EEE",
    full: "Electrical & Electronics Engineering",
    icon: "/images/services/icons/intl/domains/eee.webp",
    desc: "Power systems, smart grids, renewable energy and electric mobility, with visits to power and automation facilities.",
  },
  {
    slug: "semiconductors",
    name: "Semiconductors",
    icon: "/images/services/icons/intl/domains/semiconductors.webp",
    desc: "Chip design, fabrication, packaging and testing, with university labs and visits to semiconductor facilities.",
  },
];

const FLOW_ICONS = [
  "/images/services/icons/intl/flow/discovery-meeting.svg",
  "/images/services/icons/intl/flow/tailored-proposal.svg",
  "/images/services/icons/intl/flow/partner-connection.svg",
  "/images/services/icons/intl/flow/delivery.svg",
  "/images/services/icons/intl/flow/follow-through.svg",
];

const WHY_METRICS = [
  { value: 15798, suffix: "", label: "College students mentored, pan-India" },
  { value: 17158, suffix: "", label: "School students from idea to prototype" },
  { value: 25, suffix: "", label: "Faculty Development Programmes delivered" },
  { value: 274, suffix: "", label: "Stages as speaker & keynote" },
];

const FAQ = [
  {
    q: "What is an immersion programme?",
    a: "A short programme abroad for a student cohort, from seven days to one month. Students attend department-specific university workshops, visit industry and take part in cultural exchange at a partner university.",
  },
  {
    q: "Which departments can you design an immersion for?",
    a: "Immersions are available for AI & DS, Cybersecurity, Computer Science, IT, ECE, EEE and Semiconductors. Other departments can be scoped on request — every programme is planned department by department.",
  },
  {
    q: "Do you help with MoUs and university partnerships?",
    a: "Yes. We connect your institution with the right international university or industry partner, support MoU drafting and documentation, and help plan joint programmes such as student and faculty exchange.",
  },
  {
    q: "What does a proposal include?",
    a: "After the discovery meeting we share a written proposal covering programme design, itinerary, costs per participant and timelines.",
  },
  {
    q: "What happens after the programme?",
    a: "We close with feedback, outcome reports and certificates, and plan the next cycle with the institution.",
  },
  {
    q: "How do we start?",
    a: "Request a discovery meeting through the contact page, or call or WhatsApp us. We meet institutional leadership and departments to understand goals, student numbers and budgets before proposing anything.",
  },
];

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-xl gold-gradient-bg px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(0,0,0,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158] sm:text-base";

const ghostButtonOnDark =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5C158]/60 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-[#E5C158] hover:bg-white/[0.12] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158] sm:text-base";

const textLink =
  "inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-[#7C5B0C] transition-colors hover:text-[#061b47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]";

const eyebrowLight =
  "text-xs font-bold uppercase tracking-[0.18em] text-[#8A6A12]";
const eyebrowDark =
  "text-xs font-bold uppercase tracking-[0.18em] text-[#E5C158]";

export default function InternationalPage() {
  return (
    <div className="overflow-x-clip bg-white text-[#1E1B16]">
      <RevealProvider />

      {/* 1. HERO */}
      <section className="relative isolate overflow-hidden bg-[#041635] text-white">
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/hero/gnosis-global-global-partnerships-hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="gp-hero-image object-cover object-[74%_center] lg:object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,22,53,0.86)_0%,rgba(4,22,53,0.74)_42%,rgba(4,22,53,0.94)_100%)] lg:bg-[linear-gradient(90deg,#041635_0%,rgba(4,22,53,0.96)_30%,rgba(4,22,53,0.78)_46%,rgba(4,22,53,0.22)_68%,rgba(4,22,53,0.04)_100%)]" />
          <Image
            src="/images/international/gold-dust.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-50 mix-blend-screen lg:object-[70%_center]"
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#041635] to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex min-h-[540px] max-w-3xl flex-col justify-center py-16 sm:min-h-[600px] lg:min-h-[calc(100svh-12rem)] lg:max-w-none lg:py-20">
            <div className="max-w-2xl">
              <p
                className="gp-hero-rise inline-flex items-center gap-2.5 rounded-full border border-[#E5C158]/40 bg-[#041635]/50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E5C158] backdrop-blur-sm"
                style={{ animationDelay: "0.05s" }}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#E5C158] shadow-[0_0_10px_2px_rgba(229,193,88,0.8)]"
                />
                Global partnerships · 7 countries
              </p>
              <h1
                className="gp-hero-rise mt-5 text-balance font-display text-[2.6rem] font-bold leading-[1.03] sm:text-6xl lg:text-[68px] xl:text-[76px]"
                style={{ animationDelay: "0.15s" }}
              >
                Connect your campus to{" "}
                <span className="gp-hero-shine whitespace-nowrap">
                  the world
                </span>
              </h1>
              <p
                className="gp-hero-rise mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
                style={{ animationDelay: "0.28s" }}
              >
                GNOSIS Global partners your institution with 157+ universities
                and industry across seven countries — from the first
                conversation to a signed MoU, and every immersion in between.
              </p>
              <div
                className="gp-hero-rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
                style={{ animationDelay: "0.4s" }}
              >
                <Link
                  href={CONTACT_URL}
                  className={`${primaryButton} w-full sm:w-auto`}
                >
                  Plan your partnership{" "}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#immersion"
                  className={`${ghostButtonOnDark} w-full sm:w-auto`}
                >
                  Explore immersion programmes
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Key figures */}
        <dl className="relative z-10 border-t border-[#D6A640]/30 bg-[#041635]/70 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {HERO_STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`gp-hero-rise flex min-w-0 flex-col justify-center border-[#D6A640]/25 py-5 sm:py-6 ${
                    i % 2 === 1 ? "border-s ps-4 sm:ps-6" : ""
                  } ${i >= 2 ? "border-t lg:border-t-0" : ""} ${
                    i === 2 ? "lg:border-s lg:ps-8 xl:ps-10" : ""
                  } ${i === 3 ? "lg:ps-8 xl:ps-10" : ""}`}
                  style={{ animationDelay: `${0.55 + i * 0.1}s` }}
                >
                  <dt className="order-2 mt-1.5 text-[10px] uppercase leading-snug tracking-[0.1em] text-white/65 sm:text-xs sm:tracking-[0.12em]">
                    {stat.label}
                  </dt>
                  <dd className="order-1 font-display text-2xl font-bold leading-none text-white sm:text-3xl">
                    <CountUp value={stat.count} suffix={stat.suffix} />
                  </dd>
                </div>
              ))}
            </div>
          </div>
        </dl>
      </section>

      {/* 2. DESTINATION MARQUEE */}
      <div
        aria-hidden="true"
        className="relative overflow-hidden border-y border-[#041635]/10 bg-[linear-gradient(90deg,#C9A227_0%,#E5C158_50%,#C9A227_100%)] text-[#041635]"
      >
        <div className="marquee-viewport marquee-fade flex overflow-hidden py-3.5">
          <div
            className="marquee-track"
            style={{ animationDuration: "46s" }}
          >
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {DESTINATIONS.map((d) => (
                  <span
                    key={`${copy}-${d.code}`}
                    className="flex items-center gap-3 px-6 font-display text-lg font-bold tracking-wide sm:text-xl"
                  >
                    <Image
                      src={d.flag}
                      alt=""
                      width={28}
                      height={19}
                      className="h-[18px] w-[27px] rounded-[2px] object-cover shadow-[0_1px_4px_rgba(4,22,53,0.35)] ring-1 ring-[#041635]/20"
                    />
                    {d.country}
                    <span className="ms-3 text-[#041635]/35">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="sr-only">
        GNOSIS Global&rsquo;s seven destination countries: South Korea, Taiwan,
        Germany, Thailand, Vietnam, Singapore and Malaysia.
      </p>

      {/* 3. PROGRAMMES */}
      <section
        id="programmes"
        aria-labelledby="programmes-title"
        className="relative scroll-mt-28 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="stu-reveal mb-10 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <div className={eyebrowLight}>International programmes</div>
              <h2
                id="programmes-title"
                className="mt-3 font-display text-3xl font-bold leading-[1.08] text-[#061b47] sm:text-4xl lg:text-5xl"
              >
                Six programmes, planned around{" "}
                <span className="text-[#9A7414]">your departments</span>
              </h2>
            </div>
            <p className="text-base leading-relaxed text-[#5A5346] sm:text-lg lg:col-span-4">
              Each programme is shaped for a department&rsquo;s subject and
              students — never a generic trip. Start with one cohort, or combine
              them into a full institutional partnership.
            </p>
          </div>

          <div className="stu-reveal">
            <ProgrammeShowcase />
          </div>
        </div>
      </section>

      {/* 4. IMMERSION PROGRAMME */}
      <section
        id="immersion"
        aria-labelledby="immersion-title"
        className="relative isolate scroll-mt-28 overflow-hidden bg-[linear-gradient(180deg,#EAF8FF_0%,#C4EAFF_34%,#83D3FB_68%,#3FAFEA_100%)] py-16 text-[#06224A] sm:py-20 lg:py-28"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.55)_1.2px,transparent_1.3px)] [background-size:28px_28px] opacity-60" />
          <div className="absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.5),transparent_66%)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="stu-reveal mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-[#E5C158] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#06224A] shadow-[0_10px_24px_rgba(6,34,74,0.16)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Immersion programme
            </div>
            <h2
              id="immersion-title"
              className="mt-5 text-balance font-display text-3xl font-bold leading-[1.08] text-[#06224A] sm:text-4xl lg:text-5xl"
            >
              An immersion programme built around{" "}
              <span className="relative inline-block">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-[-0.06em] bottom-[0.06em] h-[0.36em] -rotate-1 rounded-sm bg-[#E5C158]"
                />
                <span className="relative">your department</span>
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#0B3A66]/85 sm:text-lg">
              Student cohorts spend seven days to one month at a partner
              university abroad. The programme is built for their discipline —
              university workshops in the field, industry visits and cultural
              exchange — not a generic tour.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={CONTACT_URL}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E5C158] px-6 py-3.5 text-sm font-semibold text-[#06224A] shadow-[0_14px_30px_rgba(6,34,74,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C9A227] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06224A] sm:w-auto sm:text-base"
              >
                Plan your immersion{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#global-network"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#06224A]/20 bg-white/65 px-6 py-3.5 text-sm font-semibold text-[#06224A] backdrop-blur-sm transition-all duration-200 hover:border-[#06224A]/40 hover:bg-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06224A] sm:w-auto sm:text-base"
              >
                Choose a destination{" "}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* What every immersion includes */}
          <div className="stu-reveal mt-10 grid grid-cols-2 gap-3 sm:mt-12 lg:grid-cols-4 lg:gap-4">
            {IMMERSION_PARTS.map((part) => (
              <div
                key={part.title}
                className="flex flex-col gap-2.5 rounded-2xl border border-white/80 bg-white/65 p-3.5 shadow-[0_12px_30px_rgba(6,60,110,0.1)] backdrop-blur-md sm:flex-row sm:items-center sm:gap-4 sm:p-4 lg:px-5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E5C158] text-[#06224A] shadow-[0_6px_14px_rgba(6,34,74,0.16)] sm:h-11 sm:w-11 sm:rounded-xl">
                  <part.icon
                    className="h-[18px] w-[18px] sm:h-5 sm:w-5"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </span>
                <div className="min-w-0">
                  <div className="font-display text-sm font-bold leading-snug text-[#06224A] sm:text-base">
                    {part.title}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-relaxed text-[#0B3A66]/75 sm:text-xs">
                    {part.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="stu-reveal mt-10 flex flex-col gap-1.5 sm:mt-12 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-2">
            <h3 className="font-display text-2xl font-bold text-[#06224A] sm:text-3xl">
              Seven immersion domains
            </h3>
            <p className="text-xs text-[#0B3A66]/70 sm:text-sm">
              Choose your department — the programme follows.
            </p>
          </div>

          <div className="stu-reveal mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:grid-cols-4">
            {IMMERSION_DOMAINS.map((d, i) => (
              <article
                key={d.slug}
                style={{ ["--stu-delay" as string]: `${(i % 4) * 60}ms` }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white bg-white shadow-[0_14px_34px_rgba(6,60,110,0.14)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E5C158] hover:shadow-[0_26px_54px_rgba(6,60,110,0.24)] sm:rounded-3xl"
              >
                <div className="relative flex aspect-[5/4] items-center justify-center overflow-hidden bg-[linear-gradient(155deg,#8BDAFF_0%,#36B0F0_52%,#0B74BF_100%)]">
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-white/30 blur-2xl sm:h-48 sm:w-48"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute aspect-square h-[82%] rounded-full border border-dashed border-[#F7E3A8]/80"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute aspect-square h-[70%] rounded-full bg-[radial-gradient(circle_at_34%_26%,#FFFFFF_0%,#FBF6E6_38%,#F7E3A8_74%,#E5C158_100%)] shadow-[0_18px_36px_rgba(4,40,80,0.35),inset_0_2px_1px_rgba(255,255,255,0.95)] ring-1 ring-white/90 ring-offset-[4px] ring-offset-[#0B6FB8] sm:ring-offset-[5px]"
                  />
                  <Image
                    src={d.icon}
                    alt=""
                    width={360}
                    height={360}
                    sizes="(max-width: 1023px) 50vw, 25vw"
                    className="relative h-[88%] w-auto object-contain drop-shadow-[0_16px_18px_rgba(4,40,80,0.35)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#E5C158] px-2 py-0.5 font-display text-[11px] font-bold tracking-[0.12em] text-[#06224A] shadow-[0_6px_14px_rgba(6,40,90,0.25)] sm:left-4 sm:top-4 sm:px-2.5 sm:py-1 sm:text-xs">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                  <h4 className="font-display text-[17px] font-bold leading-tight text-[#06224A] sm:text-2xl lg:text-xl xl:text-2xl">
                    {d.name}
                  </h4>
                  {d.full && (
                    <div className="mt-1.5 hidden text-[10px] font-bold uppercase leading-snug tracking-[0.12em] text-[#0A6BB5] sm:block">
                      {d.full}
                    </div>
                  )}
                  <p className="mt-2 text-xs leading-relaxed text-[#334B63] sm:mt-3 sm:text-sm">
                    {d.desc}
                  </p>
                </div>
              </article>
            ))}

            {/* CTA tile */}
            <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[linear-gradient(140deg,#F7E3A8_0%,#E5C158_45%,#C9A227_100%)] p-4 text-[#06224A] shadow-[0_20px_44px_rgba(6,34,74,0.22)] sm:rounded-3xl sm:p-7">
              <Globe2
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 -right-6 h-28 w-28 text-[#06224A]/10 sm:-bottom-10 sm:-right-8 sm:h-44 sm:w-44"
                strokeWidth={1}
              />
              <div className="relative">
                <div className="text-[9px] font-bold uppercase leading-snug tracking-[0.16em] text-[#06224A]/70 sm:text-[11px] sm:tracking-[0.18em]">
                  Another department?
                </div>
                <h3 className="mt-2.5 font-display text-base font-bold leading-tight sm:mt-3 sm:text-2xl">
                  Every immersion is designed department by department.
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#06224A]/80 sm:mt-3 sm:text-sm">
                  Tell us your department and student numbers, and we will scope
                  the programme.
                </p>
              </div>
              <Link
                href={CONTACT_URL}
                className="relative mt-4 inline-flex items-center justify-between gap-2 rounded-xl bg-[#06224A] px-3.5 py-3 text-start text-xs font-semibold leading-snug text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#08306A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06224A] sm:mt-6 sm:gap-3 sm:px-5 sm:py-3.5 sm:text-sm"
              >
                Plan your partnership
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* 5. 7-COUNTRY NETWORK */}
      <section
        id="global-network"
        aria-labelledby="network-title"
        className="scroll-mt-28 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="stu-reveal mb-9 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <div className={eyebrowLight}>7-country network</div>
              <h2
                id="network-title"
                className="mt-3 font-display text-3xl font-bold leading-[1.08] text-[#061b47] sm:text-4xl lg:text-5xl"
              >
                Where your programmes can go
              </h2>
            </div>
            <p className="text-base leading-relaxed text-[#5A5346] sm:text-lg lg:col-span-5">
              157+ university and industry partners across seven countries. Each
              destination brings its own strengths — we match the country and
              partner to your department, students and goals.
            </p>
          </div>

          <div className="stu-reveal">
            <CountryExplorer />
          </div>
        </div>
      </section>

      {/* 6. PROCESS */}
      <section
        id="process"
        aria-labelledby="process-title"
        className="scroll-mt-28 bg-[#FAF8F2] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="stu-reveal mx-auto mb-11 max-w-2xl text-center">
            <div className={eyebrowLight}>How it works</div>
            <h2
              id="process-title"
              className="mt-3 font-display text-3xl font-bold text-[#061b47] sm:text-4xl"
            >
              From first conversation to signed MoU
            </h2>
            <p className="mt-3 text-base text-[#5A5346] sm:text-lg">
              Five steps, one point of contact. You always know what happens next
              and who is responsible.
            </p>
          </div>

          <ol className="stu-reveal mt-2 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {ENGAGEMENT_STEPS.map((s, i) => (
              <li
                key={s.step}
                style={{ ["--stu-delay" as string]: `${i * 70}ms` }}
                className={`relative flex flex-col overflow-hidden rounded-3xl border border-[#C9A227] bg-white p-5 shadow-[0_16px_40px_rgba(6,27,71,0.06)] transition-transform duration-300 hover:-translate-y-1.5 sm:p-6 ${
                  i === ENGAGEMENT_STEPS.length - 1
                    ? "sm:col-span-2 lg:col-span-1"
                    : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 gold-gradient-bg"
                />
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FBF6E6] ring-1 ring-[#E5C158]">
                    <Image
                      src={FLOW_ICONS[i]}
                      alt=""
                      width={48}
                      height={48}
                      className="h-9 w-9 object-contain"
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-display text-4xl font-bold leading-none text-[#C9A227]/35"
                  >
                    {s.step}
                  </span>
                </div>
                <div className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A6A12]">
                  Step {s.step}
                </div>
                <h3 className="mt-1 font-display text-xl font-bold leading-snug text-[#061b47]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A5346]">
                  {s.detail}
                </p>
              </li>
            ))}
          </ol>

          <div className="stu-reveal mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#C9A227] bg-white px-6 py-5 sm:flex-row">
            <p className="text-center font-display text-lg font-bold text-[#061b47] sm:text-start">
              Most institutions begin with a single department.
            </p>
            <Link href={CONTACT_URL} className={textLink}>
              Book a discovery meeting{" "}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. WHY GNOSIS GLOBAL */}
      <section
        id="why-gnosis"
        aria-labelledby="why-title"
        className="relative isolate scroll-mt-28 overflow-hidden bg-[#061b47] py-16 text-white sm:py-20 lg:py-28"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/international/gold-dust.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-40 mix-blend-screen"
          />
          <div className="absolute -right-32 top-[-20%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(229,193,88,0.2),rgba(229,193,88,0)_68%)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
            {/* Founder portrait */}
            <div className="stu-reveal lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <div className="relative mx-auto w-full max-w-sm pb-7 lg:max-w-md">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 -rotate-2 rounded-[36px] border border-[#E5C158]/25 bg-[#E5C158]/[0.06]"
                />
                <figure className="relative overflow-hidden rounded-[30px] border border-[#E5C158]/60 bg-[#FBF6E6] p-2 shadow-[0_30px_70px_rgba(0,0,0,0.45)]">
                  <div className="overflow-hidden rounded-[24px]">
                    <Image
                      src="/images/founder/suganya-gladies.webp"
                      alt="Suganya Gladies AX, Founder and Institutional Strategist of GNOSIS Global"
                      width={403}
                      height={503}
                      sizes="(max-width: 1024px) 384px, 448px"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                  <figcaption className="px-4 pb-2 pt-4 text-[#061b47]">
                    <div className="font-display text-xl font-bold leading-tight">
                      {SITE_CONFIG.founder}
                    </div>
                    <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8A6A12]">
                      {SITE_CONFIG.founderTitle}
                    </div>
                  </figcaption>
                </figure>

                <div className="absolute bottom-0 right-2 rounded-2xl gold-gradient-bg px-4 py-3 text-[#041635] shadow-[0_16px_36px_rgba(0,0,0,0.4)] sm:right-0">
                  <div className="font-display text-2xl font-bold leading-none">
                    <CountUp value={13} suffix="+" />
                  </div>
                  <div className="mt-1 text-[10px] font-bold uppercase leading-snug tracking-[0.1em] text-[#041635]/75">
                    Years in education
                    <br />&amp; innovation
                  </div>
                </div>
              </div>

              <Link
                href="/founder"
                className="mt-5 inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-[#E5C158] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158]"
              >
                More about the founder{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="stu-reveal">
                <div className={eyebrowDark}>Why GNOSIS Global</div>
                <h2
                  id="why-title"
                  className="mt-3 text-balance font-display text-3xl font-bold leading-[1.08] sm:text-4xl lg:text-[44px]"
                >
                  A ready network, with someone accountable on the ground.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
                  GNOSIS Global is led by Suganya Gladies AX, who has spent more
                  than 13 years in education, incubation and innovation. She has
                  mentored more than 15,000 college students across India and
                  served four times on the national jury of the Smart India
                  Hackathon.
                </p>
              </div>

              <dl className="stu-reveal mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-white/15 py-7 sm:grid-cols-4">
                {WHY_METRICS.map((m) => (
                  <div key={m.label}>
                    <dd className="font-display text-2xl font-bold leading-none text-white sm:text-[28px]">
                      <CountUp value={m.value} suffix={m.suffix} />
                    </dd>
                    <dt className="mt-2 text-xs leading-snug text-white/60">
                      {m.label}
                    </dt>
                  </div>
                ))}
              </dl>

              <ul className="stu-reveal mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {DIFFERENTIATORS.map((d, i) => (
                  <li
                    key={d.title}
                    className={`border-t border-white/15 pt-4 ${
                      i === DIFFERENTIATORS.length - 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-sm font-bold tracking-[0.12em] text-[#E5C158]">
                        0{i + 1}
                      </span>
                      <h3 className="font-display text-lg font-bold leading-snug sm:text-xl">
                        {d.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                      {d.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-title"
        className="scroll-mt-28 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <div className="stu-reveal lg:sticky lg:top-28">
                <div className={eyebrowLight}>FAQ</div>
                <h2
                  id="faq-title"
                  className="mt-3 font-display text-3xl font-bold leading-tight text-[#061b47] sm:text-4xl"
                >
                  Common questions
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#5A5346]">
                  Still deciding what fits your campus? Tell us your departments
                  and student numbers — we will scope the programme with you.
                </p>
                <Link
                  href={CONTACT_URL}
                  className={`${primaryButton} mt-6 w-full shadow-[0_12px_28px_rgba(154,116,20,0.22)] focus-visible:outline-[#C9A227] sm:w-auto`}
                >
                  Plan your partnership{" "}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="stu-reveal space-y-3">
                {FAQ.map((item, i) => (
                  <details
                    key={item.q}
                    className="group rounded-2xl border border-[#E8DFC5] bg-[#FAF8F2] px-5 transition-colors open:border-[#C9A227] open:bg-white open:shadow-[0_16px_40px_rgba(6,27,71,0.07)] sm:px-6"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227] [&::-webkit-details-marker]:hidden sm:py-5">
                      <span className="flex items-baseline gap-3">
                        <span className="font-display text-xs font-bold tracking-[0.14em] text-[#9A7414]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-base font-bold text-[#061b47] sm:text-lg">
                          {item.q}
                        </span>
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FBF6E6] text-[#9A7414] transition-colors duration-300 group-open:bg-[#061b47] group-open:text-[#E5C158]">
                        <ChevronDown
                          className="h-4 w-4 transition-transform duration-300 group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </span>
                    </summary>
                    <p className="pb-5 pe-10 ps-8 text-sm leading-relaxed text-[#5A5346] sm:text-[15px]">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section
        id="plan"
        aria-labelledby="plan-title"
        className="relative isolate scroll-mt-28 overflow-hidden bg-[#041635] py-16 text-white sm:py-20 lg:py-28"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/hero/gnosis-global-contact-header.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[76%_center]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,22,53,0.86)_0%,rgba(4,22,53,0.78)_52%,rgba(4,22,53,0.94)_100%)] lg:bg-[linear-gradient(90deg,rgba(4,22,53,0.82)_0%,rgba(4,22,53,0.6)_34%,rgba(4,22,53,0.2)_58%,rgba(4,22,53,0.04)_100%)]" />
          <Image
            src="/images/international/gold-dust.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-30 mix-blend-screen"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="stu-reveal lg:col-span-7">
              <div className={eyebrowDark}>Start the conversation</div>
              <h2
                id="plan-title"
                className="mt-4 text-balance font-display text-3xl font-bold leading-[1.06] sm:text-4xl lg:text-[52px]"
              >
                Let&rsquo;s plan your first{" "}
                <span className="text-[#E5C158]">
                  international programme
                </span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                Tell us your institution, the departments you have in mind and
                when you would like to begin. We reply within one working day.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href={CONTACT_URL}
                  className={`${primaryButton} w-full sm:w-auto`}
                >
                  Plan your partnership{" "}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={SITE_CONFIG.brochurePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm text-sm font-semibold text-[#E5C158] underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158]"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" /> Company
                  brochure (PDF)
                </a>
              </div>
            </div>

            <ul className="stu-reveal grid gap-3 lg:col-span-5">
              <li>
                <a
                  href={CONTACT.phoneHref}
                  className="flex items-center gap-4 rounded-2xl border border-white/15 bg-[#041635]/45 p-4 backdrop-blur-md transition-colors hover:border-[#E5C158]/60 hover:bg-[#041635]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5C158]/15 text-[#E5C158]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
                      Phone and WhatsApp
                    </span>
                    <span className="mt-0.5 block text-[15px] font-semibold text-white sm:text-base">
                      {CONTACT.phone}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-white/15 bg-[#041635]/45 p-4 backdrop-blur-md transition-colors hover:border-[#E5C158]/60 hover:bg-[#041635]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/20 text-[#7BEBA2]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
                      WhatsApp
                    </span>
                    <span className="mt-0.5 block text-[15px] font-semibold text-white sm:text-base">
                      Message us on WhatsApp
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-4 rounded-2xl border border-white/15 bg-[#041635]/45 p-4 backdrop-blur-md transition-colors hover:border-[#E5C158]/60 hover:bg-[#041635]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2F6BFF]/25 text-[#BFD4FF]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
                      Email
                    </span>
                    <span className="mt-0.5 block break-words text-[15px] font-semibold text-white sm:text-base">
                      {CONTACT.email}
                    </span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-4 rounded-2xl border border-white/15 bg-[#041635]/45 p-4 backdrop-blur-md">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5C158]/15 text-[#E5C158]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
                    Location
                  </span>
                  <span className="mt-0.5 block text-[15px] font-semibold text-white sm:text-base">
                    {CONTACT.location}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
