import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Sparkles, Compass, Lightbulb, Building, Trophy, GraduationCap, Presentation } from "lucide-react";
import { PARTNER_SCHOOLS } from "@/data/gnosis";

export const metadata = {
  title: "Schools & K–12 Innovation — GNOSIS Global",
  description:
    "School strategy, new-school setup, innovation pipelines, career guidance (Classes 8–12), government-held competitions, student cohorts, FDPs, and teacher workshops.",
};

const GOVERNMENT_COMPETITIONS = [
  "INSPIRE Manak",
  "SEVA First Innovation Challenge",
  "Atal Innovation Mission",
  "Innovate India (MyGov)",
  "School Innovation & Atal Pathways",
  "School Innovation Marathon",
  "Swachh Bharat High Seva",
];

const JOURNEY_STEPS = [
  { label: "Random Idea", icon: Lightbulb },
  { label: "Career Guidance / Idea-to-Prototype Development", icon: Compass },
  { label: "Competition Readiness (Internal & External)", icon: Trophy },
];

export default function SchoolsPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      <section className="bg-white border-b border-[#E8DFC5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-2">
              Our Services &bull; Schools
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E1B16] max-w-3xl">
              Preparing Young Minds to Innovate, Lead &amp; Choose With Clarity.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#5A5346] max-w-2xl">
              From new-school strategy to K–12 innovation pipelines and career
              readiness, we help schools turn curiosity into real prototypes and
              confident career decisions.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold">
              <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#C9A227] text-[#7C5B0C]">
                17,158 School Students Mentored
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#C9A227] text-[#7C5B0C]">
                20+ Schools Across India
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#C9A227] text-[#7C5B0C]">
                ISRO Chairman Recognised IDEA Initiative
              </span>
            </div>
          </div>
          <div className="lg:col-span-4 flex justify-center">
            <div className="bg-white border border-[#E8DFC5] rounded-2xl p-6 shadow-xs">
              <Image
                src="/images/services/gnosis-global-schools-students-innovation.svg"
                alt="Students turning ideas into prototypes with career guidance and competition readiness"
                width={960}
                height={640}
                className="w-full max-w-[300px] h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-16">
            {[
              {
                icon: Building,
                title: "School Strategy & Setup Partner",
                desc: "New-school setup, curriculum frameworks, academic structure, institutional growth strategy, and access to government projects and schemes.",
              },
              {
                icon: Lightbulb,
                title: "School Innovation Pipelines",
                desc: "End-to-end idea-to-prototype labs, design thinking, and structured readiness for government-held competitions.",
              },
              {
                icon: Compass,
                title: "Career Strategy & Counselling (Classes 8–12)",
                desc: "Clarity on streams, courses, and career paths mapped to where industry is actually heading — plus parent & student orientation.",
              },
              {
                icon: Sparkles,
                title: "Keynotes, Workshops & Teacher Upskilling",
                desc: "Motivational assemblies, mindful living, youth entrepreneurship, and hands-on innovation workshops for school educators.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#FAF8F2] border border-[#E8DFC5] rounded-2xl p-7 hover:border-[#C9A227] transition-colors"
                >
                  <Icon className="w-6 h-6 text-[#C9A227] mb-3" />
                  <h2 className="font-display text-2xl font-bold text-[#1E1B16] mb-2">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#5A5346] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Competitions */}
          <div className="bg-[#FBF6E6] border-2 border-[#C9A227] rounded-2xl p-7 sm:p-9 mb-16">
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
              {GOVERNMENT_COMPETITIONS.map((name) => (
                <li
                  key={name}
                  className="flex items-start gap-2.5 bg-white border border-[#E8DFC5] rounded-xl px-4 py-3 text-sm font-semibold text-[#1E1B16]"
                >
                  <Trophy className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" />
                  <span>{name}</span>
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
              <div className="bg-[#FAF8F2] border-2 border-[#C9A227]/60 rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-11 h-11 rounded-xl bg-[#FBF6E6] border border-[#E8DFC5] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-6 h-6 text-[#9A7414]" />
                  </span>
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
              <div className="bg-[#FAF8F2] border-2 border-[#C9A227]/60 rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-11 h-11 rounded-xl bg-[#FBF6E6] border border-[#E8DFC5] flex items-center justify-center shrink-0">
                    <Presentation className="w-6 h-6 text-[#9A7414]" />
                  </span>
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
          <div className="bg-white border border-[#E8DFC5] rounded-2xl p-7 sm:p-9 mb-16">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              Process Flow
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16] mb-6">
              From Random Idea to Competition Readiness
            </h2>
            <ol className="flex flex-col md:flex-row md:items-stretch gap-3 md:gap-4">
              {JOURNEY_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <Fragment key={step.label}>
                    <li className="flex-1 min-w-0 bg-[#FAF8F2] border border-[#E8DFC5] rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-2">
                      <span className="w-10 h-10 rounded-full bg-[#FBF6E6] border border-[#C9A227] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-[#9A7414]" />
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A7414]">
                        Step 0{idx + 1}
                      </span>
                      <span className="font-display text-base sm:text-lg font-bold text-[#1E1B16] leading-snug">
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
          <div className="bg-[#FBF6E6] border-2 border-[#C9A227] rounded-2xl p-7 sm:p-9 mb-16">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              Flagship Impact Spotlight
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16] mb-3">
              The IDEA Initiative — Recognised by the Chairman of ISRO
            </h3>
            <p className="text-sm sm:text-base text-[#5A5346] leading-relaxed max-w-3xl">
              Dr. V. Narayanan, Chairman of ISRO, appreciated the school-innovation
              programme conceptualised and scaled by our founder — carrying young
              innovators from a first idea to a working prototype, a pitch, and
              national-level platforms.
            </p>
          </div>

          {/* Host Schools */}
          <div className="bg-white border border-[#E8DFC5] rounded-2xl p-7 mb-12">
            <h3 className="font-display text-2xl font-bold text-[#1E1B16] mb-4">
              Schools That Have Hosted Our Programmes
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {PARTNER_SCHOOLS.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-[#FAF8F2] border border-[#E8DFC5] text-[#1E1B16]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A227]" />
                  {s}
                </span>
              ))}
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
