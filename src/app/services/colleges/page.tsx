import Link from "next/link";
import { ArrowRight, CheckCircle2, Award, BookOpen, ShieldCheck, Coins, Mic } from "lucide-react";
import { PARTNER_COLLEGES } from "@/data/gnosis";

export const metadata = {
  title: "Colleges & Faculty Development Programs (FDPs) — GNOSIS Global",
  description:
    "Institutional strategy, incubation & IPR cells, funding pathways (IVP, SISFS, CSR), and 1–5 day Faculty Development Programs for colleges and universities.",
};

export default function CollegesPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      <section className="bg-white border-b border-[#E8DFC5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-2">
            Our Services &bull; Colleges &amp; FDPs
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E1B16] max-w-3xl">
            Strengthening Higher Education From Within.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#5A5346] max-w-2xl">
            We work with Principals, Deans, IQAC, and IIC teams to build
            incubation pipelines, R&amp;D and IPR cells, funding readiness, and
            high-impact Faculty Development Programs.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold">
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#C9A227] text-[#7C5B0C]">
              15,798 College Students Mentored
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#C9A227] text-[#7C5B0C]">
              25 FDPs Delivered
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#C9A227] text-[#7C5B0C]">
              40+ NIT &amp; College Trainers
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#C9A227] text-[#7C5B0C]">
              24-Institute TNSCST IPR Cell
            </span>
          </div>
        </div>
      </section>

      {/* Institutional Advisory */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1E1B16] mb-8">
            Institutional Advisory &amp; Ecosystem Setup
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-16">
            {[
              {
                icon: BookOpen,
                title: "Institutional Strategy & Innovation Ecosystems",
                desc: "Campus innovation pipelines, pre-incubation frameworks, and research-led entrepreneurship with documented outcomes for NAAC Criterion III and rankings.",
              },
              {
                icon: ShieldCheck,
                title: "R&D & IPR Cells",
                desc: "Setting up and running an IPR cell: disclosure processes, patent and GI filings, faculty/student awareness, and state-council reporting.",
              },
              {
                icon: Coins,
                title: "Funding Pathways & Grants",
                desc: "Government and institutional funding — IVP, SISFS, grants, and CSR. Eligibility, application strategy, pitch readiness, and follow-through.",
              },
              {
                icon: Mic,
                title: "Keynotes, Conclaves & Hackathon Jury",
                desc: "Stage keynotes on innovation, entrepreneurship, and future-readiness — backed by 4× Smart India Hackathon national jury experience.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#FAF8F2] border border-[#E8DFC5] rounded-2xl p-7 hover:border-[#C9A227] transition-colors"
                >
                  <Icon className="w-6 h-6 text-[#C9A227] mb-3" />
                  <h3 className="font-display text-2xl font-bold text-[#1E1B16] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5A5346] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Dedicated FDP Spotlight */}
          <div
            id="fdp"
            className="scroll-mt-24 bg-[#FBF6E6] border-2 border-[#C9A227] rounded-3xl p-8 sm:p-10 mb-16"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#7C5B0C] bg-white px-3 py-1 rounded-full border border-[#DFD1A7]">
                Flagship Offering &bull; Faculty Development Programs (FDPs)
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C5B0C]">
                <Award className="w-4 h-4 text-[#C9A227]" />
                25 FDPs Delivered &bull; 40+ Trainers Equipped
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1B16] mb-3">
              Train the Faculty. Multiply the Impact.
            </h2>
            <p className="text-sm sm:text-base text-[#5A5346] max-w-3xl mb-8 leading-relaxed">
              Faculty Development Programmes turn educators into mentors — so a
              campus can carry its own students from idea to prototype and IP
              long after our session ends. One trained faculty member reaches
              every cohort that follows.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                "Innovation Pedagogy & Design Thinking",
                "Research, IPR Literacy & Patent Culture",
                "Student Startup Mentoring & TRL Coaching",
                "Outcome-Based Ecosystem & Grant Readiness",
              ].map((mod, idx) => (
                <div key={mod} className="bg-white border border-[#E8DFC5] rounded-xl p-4">
                  <div className="text-xs font-bold text-[#C9A227] mb-1">
                    Module 0{idx + 1}
                  </div>
                  <div className="font-semibold text-sm text-[#1E1B16]">{mod}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#E8DFC5]">
              <div className="text-xs sm:text-sm text-[#5A5346]">
                <strong>Formats:</strong> 1-Day Intensive &bull; 3-Day Bootcamp &bull; 5-Day Train-the-Trainer (On-campus or Online)
              </div>
              <Link
                href="/contact?type=fdp"
                className="inline-flex items-center gap-2 gold-gradient-bg text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:opacity-95"
              >
                Request FDP Syllabus &amp; Dates <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Hosted Colleges */}
          <div className="bg-white border border-[#E8DFC5] rounded-2xl p-7 mb-12">
            <h3 className="font-display text-2xl font-bold text-[#1E1B16] mb-4">
              Colleges &amp; Universities Engaged
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {PARTNER_COLLEGES.map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-[#FAF8F2] border border-[#E8DFC5] text-[#1E1B16]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A227]" />
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact?type=college"
              className="inline-flex items-center gap-2 gold-gradient-bg text-white font-semibold px-6 py-3.5 rounded-xl hover:opacity-95"
            >
              Schedule a College Discovery Call <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services/international"
              className="inline-flex items-center gap-2 bg-white border border-[#C9A227] text-[#7C5B0C] font-semibold px-6 py-3.5 rounded-xl hover:bg-[#FBF6E6]"
            >
              Explore International Programmes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
