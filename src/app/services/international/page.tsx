import Link from "next/link";
import { ArrowRight, Globe2, CheckCircle2 } from "lucide-react";
import WorldNetwork from "@/components/WorldNetwork";
import { DEPARTMENTS, ENGAGEMENT_STEPS } from "@/data/gnosis";

export const metadata = {
  title: "International Partnerships & Programmes — GNOSIS Global",
  description:
    "Connect with 157+ international universities and industry partners across 7 countries: South Korea, Taiwan, Germany, Thailand, Vietnam, Singapore, and Malaysia.",
};

const INTL_PROGRAMS = [
  {
    title: "Global Immersion Programmes (7 Days to 1 Month)",
    desc: "Department-specific university workshops, industry visits, and cultural exchange.",
  },
  {
    title: "University Partnerships, MoUs & TNE",
    desc: "MoU signing, joint programmes, twinning, and transnational education (TNE) collaborations.",
  },
  {
    title: "Student & Faculty Exchange",
    desc: "Semester or short-term study abroad for students; teaching, research visits, and training for faculty.",
  },
  {
    title: "Overseas Internships & Placements",
    desc: "Structured internship and job pathways with international industry for final-year students and placement cells.",
  },
  {
    title: "Study Abroad & German Language Training",
    desc: "Course and university selection, admissions support, and German language classes linked to Germany pathways.",
  },
  {
    title: "International Conferences",
    desc: "Co-hosting, overseas partner speakers, and delegation participation abroad.",
  },
];

export default function InternationalPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      <section className="bg-white border-b border-[#E8DFC5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-2">
            Our Services &bull; International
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

      {/* Interactive 7-Country Network */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1E1B16] mb-3">
            Explore Our 7-Country Network
          </h2>
          <p className="text-sm sm:text-base text-[#5A5346] mb-8 max-w-2xl">
            Select a country below to see the programmes, immersions, and
            partnerships we can arrange immediately.
          </p>
          <WorldNetwork />
        </div>
      </section>

      {/* 6 International Programmes */}
      <section className="py-16 bg-white border-y border-[#E8DFC5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1E1B16] mb-8">
            International Programmes We Deliver
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {INTL_PROGRAMS.map((p) => (
              <div key={p.title} className="bg-white border border-[#E8DFC5] rounded-2xl p-6">
                <Globe2 className="w-5 h-5 text-[#C9A227] mb-3" />
                <h3 className="font-display text-xl font-bold text-[#1E1B16] mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-[#5A5346] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* Two-way partnership */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border-2 border-[#C9A227] rounded-2xl p-7">
              <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-1">
                For Indian Institutions
              </div>
              <h3 className="font-display text-2xl font-bold text-[#1E1B16] mb-2">
                Launch Your Next Immersion, MoU or Exchange
              </h3>
              <p className="text-sm text-[#5A5346] mb-4">
                Planned department by department for{" "}
                {DEPARTMENTS.join(", ")} — aligned to your academic calendar.
              </p>
              <Link
                href="/contact?type=international"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#9A7414]"
              >
                Scope a Programme <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-[#FBF6E6] border-2 border-[#C9A227] rounded-2xl p-7">
              <div className="text-xs font-bold uppercase tracking-widest text-[#7C5B0C] mb-1">
                For Overseas Universities &amp; Industry
              </div>
              <h3 className="font-display text-2xl font-bold text-[#1E1B16] mb-2">
                Partner With Vetted Indian Campuses
              </h3>
              <p className="text-sm text-[#5A5346] mb-4">
                Connect directly with credible Indian engineering, management,
                health sciences, and arts &amp; science institutions.
              </p>
              <Link
                href="/contact?type=international"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#7C5B0C]"
              >
                Connect With Our Team <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1E1B16] mb-8">
            End-to-End International Delivery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {ENGAGEMENT_STEPS.map((s) => (
              <div key={s.step} className="bg-[#FAF8F2] border border-[#E8DFC5] rounded-xl p-5">
                <div className="flex items-center gap-2 font-display text-xl font-bold text-[#C9A227] mb-1">
                  <CheckCircle2 className="w-4 h-4" /> {s.step}
                </div>
                <div className="font-semibold text-sm text-[#1E1B16] mb-1">{s.title}</div>
                <p className="text-xs text-[#5A5346]">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
