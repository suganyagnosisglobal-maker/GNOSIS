import Link from "next/link";
import { ArrowRight, Award, HeartHandshake, ExternalLink, Mail } from "lucide-react";
import { SITE_CONFIG, FOUNDER_CHAPTERS, RECOGNITIONS } from "@/data/gnosis";

export const metadata = {
  title: "Founder — Suganya Gladies AX | GNOSIS Global",
  description:
    "Meet Suganya Gladies AX, Founder & Institutional Strategist at GNOSIS Global — 13+ years across education, DST-supported incubation, TNSCST IPR Cell, and international alliances.",
};

export default function FounderPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      {/* Hero */}
      <section className="bg-white border-b border-[#E8DFC5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414]">
              Founder &amp; Institutional Strategist
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E1B16]">
              {SITE_CONFIG.founder}
            </h1>
            <p className="text-base sm:text-lg text-[#5A5346] leading-relaxed max-w-2xl">
              Suganya Gladies AX has worked on both sides of the table: teaching
              inside an institution and building the ecosystems that support it.
              With 13+ years across education, incubation, and innovation, she
              founded GNOSIS Global to connect campuses with strategy and
              international partnerships that deliver measurable outcomes.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 gold-gradient-bg text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:opacity-95"
              >
                <ExternalLink className="w-4 h-4" />
                Connect on LinkedIn
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 bg-white border border-[#C9A227] text-[#7C5B0C] text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-[#FBF6E6]"
              >
                <Mail className="w-4 h-4" />
                Email Suganya
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border-2 border-[#C9A227] rounded-2xl p-6 space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414]">
              At A Glance
            </div>
            <ul className="space-y-2.5 text-sm text-[#1E1B16]">
              <li>&bull; <strong>13+ Years</strong> in education &amp; innovation</li>
              <li>&bull; <strong>17,158</strong> school students mentored</li>
              <li>&bull; <strong>15,798</strong> college students mentored</li>
              <li>&bull; <strong>25</strong> FDPs &amp; <strong>274</strong> speaking stages</li>
              <li>&bull; <strong>ISRO Chairman</strong> recognised IDEA initiative</li>
              <li>&bull; <strong>4×</strong> Smart India Hackathon National Jury</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4-Chapter Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1E1B16] mb-10">
            From a Headset on a Call Floor to a Global Platform
          </h2>
          <div className="space-y-6 border-l-2 border-[#C9A227] pl-6 sm:pl-8">
            {FOUNDER_CHAPTERS.map((ch) => (
              <div
                key={ch.chapter}
                className="bg-[#FAF8F2] border border-[#E8DFC5] rounded-2xl p-6"
              >
                <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-1">
                  {ch.chapter} &bull; {ch.role}
                </div>
                <h3 className="font-display text-2xl font-bold text-[#1E1B16] mb-2">
                  {ch.title}
                </h3>
                <p className="text-sm text-[#5A5346] leading-relaxed">{ch.story}</p>
              </div>
            ))}
          </div>

          <blockquote className="mt-10 bg-[#FBF6E6] border-2 border-[#C9A227] rounded-2xl p-7 text-center font-display text-xl sm:text-2xl italic text-[#1E1B16]">
            &ldquo;I have already walked every road on this map. Let me save you
            the detours — the right person at the right time turns years into
            months.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* Recognitions */}
      <section className="py-16 bg-white border-y border-[#E8DFC5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1E1B16] mb-8">
            National Reach &amp; Recognitions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RECOGNITIONS.map((r) => (
              <div key={r.title} className="bg-white border border-[#E8DFC5] rounded-2xl p-6">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FBF6E6] text-[#7C5B0C] border border-[#DFD1A7] mb-3">
                  <Award className="w-3.5 h-3.5 text-[#C9A227]" />
                  {r.badge}
                </div>
                <h3 className="font-display text-xl font-bold text-[#1E1B16] mb-2">
                  {r.title}
                </h3>
                <p className="text-sm text-[#5A5346] leading-relaxed">{r.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Impact */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <HeartHandshake className="w-8 h-8 text-[#C9A227] mx-auto" />
          <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414]">
            A Noble Cause
          </div>
          <h2 className="font-display text-3xl font-bold text-[#1E1B16]">
            Let Every Child Dream Out Loud — Without Any Fear of the Crowd.
          </h2>
          <p className="text-sm sm:text-base text-[#5A5346] leading-relaxed">
            Before the strategy decks, Suganya is a social activist and
            educationist supporting two NGOs working on girl-child education and
            leading campaigns for girls&apos; access to schooling.
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 gold-gradient-bg text-white font-semibold px-6 py-3 rounded-xl hover:opacity-95"
            >
              Connect With Suganya <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
