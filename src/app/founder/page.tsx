import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Check, HeartHandshake, ExternalLink, Mail } from "lucide-react";
import { SITE_CONFIG, FOUNDER_CHAPTERS, RECOGNITIONS } from "@/data/gnosis";

const LEADERSHIP = [
  {
    name: "Suganya Gladies",
    role: "Founder and CEO",
    photo: null,
  },
  {
    name: "Mr. SathishKumar Elangovan",
    role: "CBO - Chief Business Officer",
    photo: "/images/team/sathishkumar-elangovan.webp",
  },
  {
    name: "Dr. Devandran",
    role: "Chief Partnerships Officer (CPO)",
    photo: "/images/team/devandran.webp",
  },
];

export const metadata = {
  title: "Founder — Suganya Gladies AX | GNOSIS Global",
  description:
    "Meet Suganya Gladies AX, Founder & Institutional Strategist at GNOSIS Global — 13+ years across education, DST-supported incubation, TNSCST IPR Cell, and international alliances.",
};

export default function FounderPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      {/* Leadership Team */}
      <section id="leadership" className="scroll-mt-28 lg:scroll-mt-32 bg-[#FAF8F2] border-b border-[#E8DFC5] py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-3">
              Our Leadership
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#061b47] leading-[1.1]">
              Leaders Behind GNOSIS
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#5A5346] leading-relaxed">
              Guiding our journey with vision and deep institutional experience.
            </p>
            <ul className="mt-6 space-y-4">
              {[
                "Our leadership team brings together seasoned pioneers and strategic thinkers from education, innovation and industry.",
                "They are the driving force behind our commitment to innovation, growth, and excellence in global partnerships.",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-[#C9A227] text-white flex items-center justify-center">
                    <Check className="w-4 h-4" strokeWidth={3} />
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-[#1E1B16] leading-snug">
                    {line}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="clay-btn mt-8 inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7414] focus-visible:ring-offset-2"
            >
              Connect With Our Team <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-9 sm:gap-5 lg:gap-4 xl:gap-6">
            {LEADERSHIP.map((member) => (
              <div key={member.name} className="flex flex-col items-center text-center">
                <div
                  className={`relative w-36 h-36 sm:w-40 sm:h-40 lg:w-32 lg:h-32 xl:w-40 xl:h-40 rounded-full overflow-hidden bg-gradient-to-br from-[#FBF6E6] via-white to-[#EFE0C4] shadow-[0_8px_20px_rgba(6,27,71,0.12)] flex items-center justify-center shrink-0 ${
                    member.photo ? "" : "border-2 border-[#C9A227]/70"
                  }`}
                >
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={`${member.name}, ${member.role}`}
                      fill
                      sizes="(min-width: 1280px) 160px, 160px"
                      className="object-cover"
                    />
                  ) : (
                    <svg
                      role="img"
                      aria-label={`${member.name} portrait placeholder`}
                      viewBox="0 0 64 64"
                      fill="currentColor"
                      className="w-1/2 h-1/2 text-[#C9A227]"
                    >
                      <circle cx="32" cy="22" r="11" />
                      <path d="M12 57c0-11.6 8.9-20 20-20s20 8.4 20 20v2H12v-2Z" />
                    </svg>
                  )}
                </div>
                <h3 className="font-display text-lg sm:text-xl lg:text-[17px] xl:text-xl font-bold text-[#1E1B16] mt-4 leading-snug">
                  {member.name}
                </h3>
                <p className="text-sm sm:text-[15px] lg:text-[13px] xl:text-[15px] text-[#5A5346] mt-1 leading-snug">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hero */}
      <section id="founder" className="scroll-mt-28 lg:scroll-mt-32 bg-white border-b border-[#E8DFC5] py-16">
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
