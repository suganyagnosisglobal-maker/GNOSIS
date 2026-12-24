import Link from "next/link";
import { ArrowRight, Award, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Case Studies — GNOSIS Global",
  description:
    "Verified institutional impact stories spanning school innovation, TNSCST IPR Cells, flagship Faculty Development Programs, and national hackathons.",
};

const CASE_STUDIES = [
  {
    tag: "Schools • K–12 Innovation",
    metric: "ISRO Chairman Recognised",
    title: "The IDEA School-Innovation Initiative",
    summary:
      "Conceptualised and scaled a structured school-innovation pipeline taking young innovators from curiosity to working prototype, pitch, and national exposure.",
    highlights: [
      "Appreciated by Dr. V. Narayanan, Chairman of ISRO",
      "Scaled across 20+ schools through INSPIRE & Bharath Ideathon",
      "Contributed to 17,158 school students mentored",
    ],
  },
  {
    tag: "Colleges • IPR & Research",
    metric: "24 Institutes",
    title: "IPR Cell Coordination With TNSCST",
    summary:
      "Built patent literacy, disclosure processes, and research-led entrepreneurship across a full institutional group for the Tamil Nadu State Council for Science & Technology.",
    highlights: [
      "Standardised disclosure and GI/patent filing workflows",
      "Faculty & student IP awareness across departments",
      "Aligned with state-council reporting and NAAC Criterion III",
    ],
  },
  {
    tag: "Faculty Development • FDP",
    metric: "40+ Trainers Equipped",
    title: "Flagship Train-the-Trainer FDP",
    summary:
      "Delivered a flagship Faculty Development Programme equipping faculty members — including participants from NITs and leading institutions — to lead campus innovation pipelines independently.",
    highlights: [
      "Part of 25 FDPs delivered across institutions",
      "Focused on design thinking, IPR literacy & TRL mentoring",
      "Multiplier effect reaching every future student cohort",
    ],
  },
  {
    tag: "National Platforms • Evaluation",
    metric: "4× National Jury",
    title: "Smart India Hackathon National Jury",
    summary:
      "Invited four times to serve on the national jury of India's largest hackathon, evaluating student-built prototypes for real-world feasibility and scalability.",
    highlights: [
      "Cross-disciplinary evaluation of working prototypes",
      "Bridges campus projects with industry & startup expectations",
      "Strengthens mentoring standards across partner colleges",
    ],
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      <section className="bg-white border-b border-[#E8DFC5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-2">
            Resources &bull; Case Studies
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E1B16] max-w-3xl">
            Verified Outcomes &amp; Institutional Impact
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#5A5346] max-w-2xl">
            Selected programmes and ecosystem initiatives delivered across
            schools, colleges, state councils, and national innovation platforms.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {CASE_STUDIES.map((cs) => (
              <div
                key={cs.title}
                className="bg-white border-2 border-[#C9A227] rounded-2xl p-7 sm:p-8 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FBF6E6] text-[#7C5B0C] border border-[#DFD1A7]">
                      {cs.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#9A7414]">
                      <Award className="w-3.5 h-3.5 text-[#C9A227]" />
                      {cs.metric}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#1E1B16] mb-3">
                    {cs.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#5A5346] leading-relaxed mb-5">
                    {cs.summary}
                  </p>
                  <ul className="space-y-2">
                    {cs.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-[#1E1B16]">
                        <CheckCircle2 className="w-4 h-4 text-[#C9A227] mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white border-2 border-[#C9A227] rounded-2xl p-8 text-center">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16] mb-2">
              Plan a Measurable Programme for Your Institution
            </h3>
            <p className="text-sm sm:text-base text-[#5A5346] mb-6 max-w-xl mx-auto">
              Tell us your goals, department, and timeline — we will prepare a
              tailored proposal within one working day.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 gold-gradient-bg text-white font-semibold px-6 py-3 rounded-xl hover:opacity-95"
            >
              Request a Proposal <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
