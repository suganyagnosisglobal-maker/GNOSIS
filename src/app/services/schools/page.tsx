import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Trophy } from "lucide-react";
import { PARTNER_SCHOOLS } from "@/data/gnosis";

export const metadata = {
  title: "Schools & K–12 Innovation — GNOSIS Global",
  description:
    "School strategy, new-school setup, innovation pipelines, career guidance (Classes 8–12), government-held competitions, student cohorts, FDPs, and teacher workshops.",
};

const GOVERNMENT_COMPETITIONS = [
  {
    name: "INSPIRE Manak",
    outline:
      "National award for student innovations. We guide teams from idea to prototype and through district, state and national levels.",
  },
  {
    name: "SEVA First Innovation Challenge",
    outline:
      "Innovation challenge for school students. We help teams shape a real problem, build a working model and prepare a clear pitch.",
  },
  {
    name: "Atal Innovation Mission",
    outline:
      "National mission for school tinkering and innovation. We support Atal Tinkering Lab projects and showcase entries.",
  },
  {
    name: "Innovate India (MyGov)",
    outline:
      "Government innovation contest hosted on MyGov. We help students submit practical ideas and present them with a strong case.",
  },
  {
    name: "School Innovation & Atal Pathways",
    outline:
      "School innovation pathway linked to Atal goals. We mentor student teams across discovery, building and demo day.",
  },
  {
    name: "School Innovation Marathon",
    outline:
      "Time-bound innovation sprint for school teams. We coach students to finish a prototype and pitch within the event window.",
  },
  {
    name: "Swachh Bharat High Seva",
    outline:
      "Student challenge on cleanliness and community service. We help teams design simple solutions with real local impact.",
  },
];

const JOURNEY_STEPS = [
  {
    label: "Random Idea",
    icon: "/images/services/icons/schools-process-random-idea.webp",
  },
  {
    label: "Career Guidance / Idea-to-Prototype Development",
    icon: "/images/services/icons/schools-process-idea-to-prototype.webp",
  },
  {
    label: "Competition Readiness (Internal & External)",
    icon: "/images/services/icons/schools-process-competition-readiness.webp",
  },
];

export default function SchoolsPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      <section className="relative isolate flex min-h-[calc(100svh-6.25rem)] sm:min-h-[calc(100svh-6.75rem)] items-center overflow-hidden bg-[#061b47]">
        <Image
          src="/images/hero/gnosis-global-schools-students-innovation.webp"
          alt="Indian school students looking ahead with innovation, globe, rocket and growth icons behind them"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_35%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#041635]/90 via-[#041635]/55 to-[#041635]/10"
        />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#E5C158] mb-2">
              Our Services &bull; Schools
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold text-white leading-[1.1] drop-shadow-[0_2px_12px_rgba(4,22,59,0.55)]">
              Preparing Young Minds to{" "}
              <span className="block text-[#E5C158]">Innovate, Lead &amp; Choose With Clarity.</span>
            </h1>
            <div className="mt-5 flex items-center max-w-xs">
              <span className="h-1 w-24 bg-[#C9A227] rounded-l-full" />
              <span className="h-[3px] flex-1 bg-white/85 rounded-r-full" />
            </div>
            <p className="mt-5 text-base sm:text-lg text-white/90 max-w-2xl">
              From new-school strategy to K–12 innovation pipelines and career
              readiness, we help schools turn curiosity into real prototypes and
              confident career decisions.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold">
              {[
                "17,158 School Students Mentored",
                "20+ Schools Across India",
                "ISRO Chairman Recognised IDEA Initiative",
              ].map((badge) => (
                <span
                  key={badge}
                  className="px-4 py-2 rounded-full bg-[#C9A227] text-white shadow-[inset_3px_3px_6px_rgba(255,255,255,0.45),inset_-3px_-3px_6px_rgba(124,91,12,0.55),0_8px_18px_rgba(4,22,59,0.4)]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white" aria-labelledby="school-services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              What we offer
            </div>
            <h2 id="school-services" className="font-display text-3xl sm:text-4xl font-bold text-[#1E1B16]">
              Our Services for Schools
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:gap-7 mb-16">
            {[
              {
                icon: "/images/services/icons/school-strategy-setup.svg",
                title: "School Strategy & Setup Partner",
              },
              {
                icon: "/images/services/icons/school-innovation-pipelines.svg",
                title: "School Innovation Pipelines",
              },
              {
                icon: "/images/services/icons/career-strategy-counselling.svg",
                title: "Career Strategy & Counselling (Classes 8–12)",
              },
              {
                icon: "/images/services/icons/keynotes-teacher-upskilling.svg",
                title: "Keynotes, Workshops & Teacher Upskilling",
              },
            ].map((item) => {
              return (
                <div
                  key={item.title}
                  className="clay-shadow bg-white border-2 border-[#C9A227] rounded-2xl p-3 sm:p-6 md:p-7 aspect-square md:aspect-auto flex flex-col items-center justify-center text-center"
                >
                  <Image
                    src={item.icon}
                    alt=""
                    width={80}
                    height={80}
                    className="w-11 h-11 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain mb-2 sm:mb-3 shrink-0"
                  />
                  <h3 className="font-display text-sm sm:text-xl md:text-2xl font-bold leading-snug text-[#1E1B16]">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>

          {/* Competitions */}
          <div className="clay-shadow bg-[#F5E9D3] border-2 border-[#C9A227] rounded-2xl p-7 sm:p-9 mb-16">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              Competitions
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16] mb-3">
              Government-held Competitions
            </h2>
            <p className="text-sm sm:text-base text-[#5A5346] leading-relaxed max-w-3xl mb-6">
              We prepare students for both internal school-hosted hackathons and
              ideathons, and external government forums — from the first spark of
              an idea to a working prototype and a confident final pitch.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {GOVERNMENT_COMPETITIONS.map((comp) => (
                <li
                  key={comp.name}
                  className="clay-shadow bg-white border-2 border-[#C9A227] rounded-2xl px-5 py-4"
                >
                  <div className="flex items-start gap-2.5">
                    <Trophy className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-[#1E1B16]">
                        {comp.name}
                      </div>
                      <p className="text-xs sm:text-sm text-[#5A5346] leading-relaxed mt-1">
                        {comp.outline}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Offerings */}
          <div className="mb-16">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              Main Offerings
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16] mb-6">
              Two Core Tracks
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              <div className="clay-shadow bg-[#F5E9D3] border-2 border-[#C9A227] rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-4">
                  <Image
                    src="/images/services/icons/schools-track-student-cohort.svg"
                    alt=""
                    width={80}
                    height={80}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0"
                  />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414]">
                      For Students
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#1E1B16]">
                      Cohort
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-[#5A5346] leading-relaxed">
                  <strong className="font-semibold text-[#1E1B16]">3-month / 6-month</strong>{" "}
                  structured program guiding students from a random idea to a
                  prototype and competition readiness.
                </p>
              </div>
              <div className="clay-shadow bg-[#F5E9D3] border-2 border-[#C9A227] rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-4">
                  <Image
                    src="/images/services/icons/schools-track-faculty-fdp.svg"
                    alt=""
                    width={80}
                    height={80}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0"
                  />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414]">
                      For Faculty
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#1E1B16]">
                      FDP
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-[#5A5346] leading-relaxed">
                  <strong className="font-semibold text-[#1E1B16]">1-day, 2-day, or 3-day</strong>{" "}
                  Faculty Development Program.
                </p>
              </div>
            </div>
          </div>

          {/* Process Flow Diagram */}
          <div className="clay-shadow bg-white border-2 border-[#C9A227] rounded-2xl p-7 sm:p-9 mb-16">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              Process Flow
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16] mb-6">
              From Random Idea to Competition Readiness
            </h2>
            <ol className="flex flex-col md:flex-row md:items-stretch gap-3 md:gap-4">
              {JOURNEY_STEPS.map((step, idx) => {
                return (
                  <Fragment key={step.label}>
                    <li className="flex-1 min-w-0 flex flex-col items-center justify-center text-center gap-2 py-2">
                      <Image
                        src={step.icon}
                        alt=""
                        width={128}
                        height={128}
                        className="w-24 h-24 sm:w-28 sm:h-28 object-contain"
                      />
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A7414]">
                        Step 0{idx + 1}
                      </span>
                      <span className="font-display text-base sm:text-lg font-bold text-[#1E1B16] leading-snug max-w-[220px]">
                        {step.label}
                      </span>
                    </li>
                    {idx < JOURNEY_STEPS.length - 1 && (
                      <li
                        aria-hidden="true"
                        className="flex items-center justify-center text-[#C9A227] shrink-0"
                      >
                        <ArrowRight className="w-6 h-6 rotate-90 md:rotate-0" />
                      </li>
                    )}
                  </Fragment>
                );
              })}
            </ol>
          </div>

          {/* IDEA Spotlight */}
          <div className="clay-shadow bg-[#FBF6E6] border-2 border-[#C9A227] rounded-3xl p-7 sm:p-10 mb-16">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              Flagship Impact Spotlight
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16] mb-3">
              The IDEA Initiative, Recognised by the Chairman of ISRO
            </h3>
            <p className="text-sm sm:text-base text-[#5A5346] leading-relaxed max-w-3xl">
              Dr. V. Narayanan, Chairman of ISRO, appreciated the school-innovation
              programme conceptualised and scaled by our founder, carrying young
              innovators from a first idea to a working prototype, a pitch, and
              national-level platforms.
            </p>
          </div>

          {/* Host Schools */}
          <div
            className="mb-12 overflow-hidden"
            style={{ fontFamily: "var(--font-marquee), system-ui, sans-serif" }}
          >
            <div className="flex flex-col items-center text-center mb-8">
              <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
                Partner Schools
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16]">
                Schools That Have Hosted Our Programmes
              </h3>
              <p className="text-xs sm:text-sm text-[#5A5346] mt-1.5 max-w-xl">
                17+ partner schools reached through K–12 innovation, IDEA labs &amp; career programmes
              </p>
            </div>
            <div className="marquee-viewport marquee-fade relative w-full overflow-hidden py-1">
              <div className="marquee-track-slow items-stretch gap-4">
                {[...PARTNER_SCHOOLS, ...PARTNER_SCHOOLS].map((school, idx) => (
                  <Link
                    key={`${school}-${idx}`}
                    href="/contact?type=school"
                    className="clay-shadow group shrink-0 w-64 sm:w-72 bg-white border-2 border-[#C9A227] rounded-2xl p-5 flex flex-col justify-between select-none"
                  >
                    <div className="mb-3">
                      <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-1">
                        Partner School
                      </div>
                      <div className="text-base font-bold text-[#1E1B16] leading-snug group-hover:text-[#7C5B0C] transition-colors">
                        {school}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/contact?type=school"
              className="inline-flex items-center gap-2 gold-gradient-bg text-white font-semibold px-7 py-3.5 rounded-xl hover:opacity-95"
            >
              Request a School Programme Proposal <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
