import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, GraduationCap, Building2, Globe2 } from "lucide-react";
import { PILLARS, PROGRAMMES, DEPARTMENTS, ENGAGEMENT_STEPS } from "@/data/gnosis";

export const metadata = {
  title: "Our Services — GNOSIS Global",
  description:
    "Explore GNOSIS Global's two pillars and ten programmes across Schools, Colleges & Faculty Development Programs, and International Partnerships.",
};

export default function ServicesOverviewPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      {/* Hero */}
      <section className="bg-white border-b border-[#E8DFC5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-2">
            Our Services
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E1B16] max-w-3xl">
            Focused Advisory. Global Outcomes.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#5A5346] max-w-2xl">
            Institutions can engage GNOSIS Global for a single programme or a
            long-term partnership across our two pillars: Strategic Advisory and
            International Partnerships.
          </p>
        </div>
      </section>

      {/* 3 Tracks */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-16">
            {[
              {
                icon: GraduationCap,
                title: "Schools",
                sub: "K–12 Strategy & Innovation",
                desc: "New-school setup, curriculum frameworks, IDEA/INSPIRE innovation labs, career clarity (Classes 8–12), and teacher workshops.",
                href: "/services/schools",
              },
              {
                icon: Building2,
                title: "Colleges and Universities",
                sub: "Higher Education & Faculty Upskilling",
                desc: "Institutional strategy, incubation & IPR cells, funding pathways (IVP, SISFS, CSR), and 1–5 day Faculty Development Programs.",
                href: "/services/colleges",
              },
              {
                icon: Globe2,
                title: "International",
                sub: "7 Countries & 157+ Partners",
                desc: "University MoUs, TNE, 7-day to 1-month global immersions, student/faculty exchange, overseas internships, and German language.",
                href: "/services/international",
              },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <Link
                  key={t.title}
                  href={t.href}
                  className="group bg-[#FAF8F2] border border-[#E8DFC5] hover:border-[#C9A227] rounded-2xl p-7 transition-colors"
                >
                  <Icon className="w-7 h-7 text-[#C9A227] mb-4" />
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#9A7414]">
                    {t.sub}
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#1E1B16] mt-1 mb-2">
                    {t.title}
                  </h2>
                  <p className="text-sm text-[#5A5346] mb-4 leading-relaxed">
                    {t.desc}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9A7414] group-hover:translate-x-0.5 transition-transform">
                    View Track <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Two Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {PILLARS.map((p) => (
              <div key={p.id} className="bg-white border-2 border-[#C9A227] rounded-2xl p-7">
                <div className="mb-5 flex items-center justify-center">
                  <Image
                    src={
                      p.id === "advisory"
                        ? "/images/services/gnosis-global-strategic-advisory.png"
                        : "/images/services/gnosis-global-international-partnerships.png"
                    }
                    alt={p.title}
                    width={420}
                    height={280}
                    className="w-full max-w-[340px] h-auto object-contain mix-blend-multiply"
                  />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414]">
                  {p.subtitle}
                </div>
                <h3 className="font-display text-2xl font-bold text-[#1E1B16] mt-1 mb-4">
                  {p.title}
                </h3>
                <ul className="space-y-2.5">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-[#1E1B16]">
                      <CheckCircle2 className="w-4 h-4 text-[#C9A227] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 10 Programmes Matrix */}
          <div className="mb-14">
            <h2 className="font-display text-3xl font-bold text-[#1E1B16] mb-6">
              Programmes We Deliver
            </h2>
            <div className="overflow-x-auto border border-[#E8DFC5] rounded-2xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#FBF6E6] border-b-2 border-[#C9A227] text-[#7C5B0C]">
                    <th className="py-3.5 px-4 max-[367px]:px-2 font-bold">Programme</th>
                    <th className="py-3.5 px-4 max-[367px]:px-2 font-bold">Who It Serves</th>
                    <th className="py-3.5 px-4 max-[367px]:px-2 font-bold">What It Includes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8DFC5]">
                  {PROGRAMMES.map((prog) => (
                    <tr key={prog.name} className="hover:bg-[#FAF8F2]">
                      <td className="py-3.5 px-4 max-[367px]:px-2 font-semibold text-[#1E1B16]">
                        {prog.name}
                      </td>
                      <td className="py-3.5 px-4 max-[367px]:px-2 text-[#5A5346]">{prog.serves}</td>
                      <td className="py-3.5 px-4 max-[367px]:px-2 text-[#5A5346]">{prog.includes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Departments */}
          <div className="bg-[#FAF8F2] border border-[#E8DFC5] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-1">
                Department-Wise Design
              </div>
              <p className="text-sm text-[#5A5346]">
                Programmes are planned department by department — never a generic trip.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {DEPARTMENTS.map((d) => (
                <span
                  key={d}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-[#C9A227] text-[#7C5B0C]"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Process */}
      <section className="py-14 bg-white border-t border-[#E8DFC5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16] mb-8">
            Our 5-Step Engagement Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {ENGAGEMENT_STEPS.map((s) => (
              <div key={s.step} className="bg-white border border-[#E8DFC5] rounded-xl p-5">
                <div className="font-display text-xl font-bold text-[#C9A227] mb-1">
                  {s.step}
                </div>
                <div className="font-semibold text-sm text-[#1E1B16] mb-1">
                  {s.title}
                </div>
                <p className="text-xs text-[#5A5346]">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
