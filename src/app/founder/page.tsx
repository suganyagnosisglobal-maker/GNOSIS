import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  HeartHandshake,
  Sparkles,
  GraduationCap,
  FlaskConical,
  BadgeCheck,
  Quote,
} from "lucide-react";
import { SITE_CONFIG, RECOGNITIONS } from "@/data/gnosis";

export const metadata = {
  title: "Founder — Suganya Gladies AX | GNOSIS Global",
  description:
    "Meet Suganya Gladies AX, Founder & Institutional Strategist at GNOSIS Global — 13+ years across education, DST-supported incubation, TNSCST IPR Cell, and international alliances.",
};

const JOURNEY = [
  {
    icon: GraduationCap,
    title: "Classroom to Campus",
    text: "Assistant Professor and ICT Coordinator, then DST-supported incubation and the TNSCST IPR Cell across 24 institutes.",
  },
  {
    icon: Sparkles,
    title: "National Innovation",
    text: "Conceptualised and scaled the IDEA initiative, recognised by the Chairman of ISRO, and judged the Smart India Hackathon 4 times.",
  },
  {
    icon: FlaskConical,
    title: "Research to Startup",
    text: "Mentored student founders across Technology Readiness Levels and guided them to funding, industry and investors.",
  },
  {
    icon: BadgeCheck,
    title: "Global Partnerships",
    text: "Built a vetted university and industry network across 7 countries, from first conversation to signed MoU and delivery.",
  },
];

export default function FounderPage() {
  return (
    <div className="bg-white text-[#1E1B16] overflow-x-clip">
      {/* Hero with centred logo */}
      <section className="relative isolate overflow-hidden border-b border-[#E8DFC5] bg-gradient-to-b from-[#FBF6E6] via-white to-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#E5C158]/30 blur-3xl" />
          <div className="absolute -right-24 top-32 h-80 w-80 rounded-full bg-[#061b47]/10 blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border-2 border-[#C9A227] p-3 flex items-center justify-center shadow-[inset_3px_3px_7px_rgba(255,255,255,0.95),inset_-3px_-3px_7px_rgba(176,144,92,0.3),0_14px_30px_rgba(154,116,20,0.28)]">
              <Image
                src={SITE_CONFIG.logo}
                alt="GNOSIS Global logo"
                width={112}
                height={112}
                priority
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9A7414] bg-white/80 border border-[#E8DFC5] rounded-full px-4 py-1.5 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A227]" />
            Our Founder
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1E1B16] leading-[1.05]">
            Suganya Gladies AX
          </h1>
          <p className="mt-3 font-display text-lg sm:text-2xl font-semibold text-[#7C5B0C]">
            Founder and CEO, GNOSIS Global | Institutional Strategist
          </p>
          <p className="mt-5 text-base sm:text-lg text-[#5A5346] max-w-2xl mx-auto leading-relaxed">
            She has worked on both sides of the table: teaching inside an
            institution and building the ecosystems that support it. Today she
            connects campuses with strategy and international partnerships that
            deliver measurable outcomes.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#recognitions"
              className="clay-btn inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7414] focus-visible:ring-offset-2"
            >
              Explore Recognition <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 gold-gradient-bg text-white font-semibold px-6 py-3 rounded-xl hover:opacity-95 transition-opacity"
            >
              Connect With Suganya <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2.5 text-xs font-semibold text-[#1E1B16]">
            {["13+ Years Experience", "4× National Jury", "ISRO Recognised"].map(
              (chip) => (
                <span
                  key={chip}
                  className="clay-shadow inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border-2 border-[#C9A227]/60"
                >
                  <Award className="w-3.5 h-3.5 text-[#C9A227]" />
                  {chip}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Founder Profile */}
      <section
        id="founder"
        className="scroll-mt-28 lg:scroll-mt-32 py-16 sm:py-20 bg-white"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr] gap-10 lg:gap-14 items-start">
          <div className="relative mx-auto w-full max-w-[300px] md:max-w-none md:sticky md:top-32">
            <div className="clay-shadow relative aspect-[5/6] rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#FBF6E6] via-white to-[#EFE0C4] border-2 border-[#E8DFC5] p-2">
              <div className="relative w-full h-full rounded-[1.6rem] overflow-hidden">
                <Image
                  src="/images/founder/suganya-gladies.webp"
                  alt="Suganya Gladies AX, Founder and CEO of GNOSIS Global"
                  fill
                  sizes="(min-width: 1024px) 320px, (min-width: 768px) 280px, 300px"
                  className="object-cover object-[center_20%]"
                />
              </div>
            </div>
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-[#061b47] text-white rounded-2xl px-5 py-2.5 flex items-center gap-3 border-2 border-[#C9A227] shadow-[0_10px_24px_rgba(6,27,71,0.3)] whitespace-nowrap">
              <span className="font-display text-2xl sm:text-3xl font-bold text-[#E5C158] leading-none">
                13+
              </span>
              <span className="text-[11px] font-medium text-white/90 leading-tight">
                Years across education,
                <br />
                incubation &amp; innovation
              </span>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              The Journey
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#061b47] leading-tight mb-5">
              From a call floor to a national platform.
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-[#5A5346] leading-relaxed">
              <p>
                Suganya Gladies AX started as a BPO agent, then moved into
                education as an Assistant Professor and ICT Coordinator. From
                there she stepped into the innovation ecosystem: a DST-supported
                incubator, and the TNSCST IPR Cell across 24 institutes.
              </p>
              <p>
                Her work has been recognised by the ISRO Chairman for the IDEA
                initiative. She has served four times on the Smart India
                Hackathon national jury. She founded GNOSIS Global to bring
                that experience to schools, colleges and universities.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {JOURNEY.map((item) => (
                <div
                  key={item.title}
                  className="clay-shadow flex items-start gap-3.5 bg-white border-2 border-[#C9A227]/60 rounded-2xl p-4 sm:p-5"
                >
                  <span className="shrink-0 w-11 h-11 rounded-xl bg-[#FBF6E6] border border-[#E8DFC5] flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-[#9A7414]" />
                  </span>
                  <div>
                    <div className="font-display text-base sm:text-lg font-bold text-[#1E1B16] leading-snug">
                      {item.title}
                    </div>
                    <p className="mt-1 text-xs sm:text-sm text-[#5A5346] leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder & CEO Message */}
      <section
        id="message"
        className="scroll-mt-28 lg:scroll-mt-32 py-16 sm:py-20 bg-white"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="clay-shadow relative overflow-hidden rounded-[2rem] border-2 border-[#C9A227] bg-white p-6 sm:p-10 lg:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#C9A227] via-[#E5C158] to-[#C9A227]" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#FBF6E6] blur-2xl" />

            <div className="relative grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-8 lg:gap-12 items-start">
              <div className="mx-auto w-full max-w-[220px] lg:sticky lg:top-32">
                <div className="relative aspect-[5/6] rounded-3xl overflow-hidden bg-gradient-to-br from-[#FBF6E6] via-white to-[#EFE0C4] border-2 border-[#E8DFC5] p-1.5">
                  <div className="relative w-full h-full rounded-[1.15rem] overflow-hidden">
                    <Image
                      src="/images/founder/suganya-gladies.webp"
                      alt="Suganya Gladies AX, Founder and CEO of GNOSIS Global"
                      fill
                      sizes="(min-width: 1024px) 220px, 220px, 50vw"
                      className="object-cover object-[center_20%]"
                    />
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <div className="font-display text-lg font-bold text-[#1E1B16]">
                    Suganya Gladies AX
                  </div>
                  <div className="text-xs sm:text-sm text-[#7C5B0C] font-semibold">
                    Founder &amp; CEO, Gnosis Global
                  </div>
                </div>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
                  Message from the Founder &amp; CEO
                </div>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-[38px] font-bold text-[#061b47] leading-tight italic">
                  Your institution can grow. Let us show you how.
                </h2>

                <div className="mt-6 space-y-4 text-sm sm:text-base text-[#5A5346] leading-relaxed">
                  <p>
                    Every institution has more in it than its results show. I
                    have seen this from the inside, and it is the reason I
                    started Gnosis Global.
                  </p>
                  <p>
                    For more than 13 years I have worked across education,
                    incubation and innovation. I have worked with government
                    forums, including running the IPR Cell for the Tamil Nadu
                    State Council for Science and Technology. I have supported
                    many institutions and worked closely with the people who
                    carry them: managements, secretaries and institution
                    owners. I have been invited four times to the national jury
                    of the Smart India Hackathon, where I see what young people
                    can do when someone believes in their ideas.
                  </p>

                  <div className="clay-shadow relative my-6 rounded-2xl border-2 border-[#C9A227] bg-[#FBF6E6] px-6 py-6 sm:px-8 sm:py-7">
                    <Quote
                      aria-hidden="true"
                      className="absolute -top-4 left-5 w-9 h-9 text-[#C9A227] fill-[#FBF6E6]"
                    />
                    <p className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-[#061b47] leading-snug">
                      I can tell you what is missing, and I can show you how to
                      grow.
                    </p>
                    <div className="mt-3 text-xs sm:text-sm font-semibold text-[#7C5B0C]">
                      Suganya Gladies AX &mdash; Founder &amp; CEO, Gnosis
                      Global
                    </div>
                  </div>

                  <p>
                    I have taught in the classroom, coordinated technology,
                    built innovation programmes and worked side by side with
                    leadership. Because I have worked in all these areas, I can
                    see how they connect. I can tell you what is missing, and I
                    can show you how to grow.
                  </p>
                  <p>
                    That is what we bring to you. We turn NAAC and NIRF from a
                    yearly worry into a reason to improve. We build innovation
                    and entrepreneurship that students are proud of. We energise
                    faculty through seminars, workshops and FDPs. We take the
                    same drive into schools, where a school innovation
                    programme I conceptualised was appreciated by Dr. V.
                    Narayanan, Chairman of ISRO. And through global consulting,
                    we help you look beyond your own borders.
                  </p>
                  <p>
                    To every management, secretary, principal and teacher
                    reading this: do not settle for keeping up. Your next big
                    idea may already be sitting in one of your classrooms. Your
                    strongest years can still be ahead of you.
                  </p>

                  <div className="clay-shadow mt-6 rounded-2xl border-2 border-[#061b47]/15 bg-[#FAF8F2] px-5 py-5 sm:px-6">
                    <p className="font-display text-base sm:text-lg font-bold text-[#061b47] leading-snug">
                      Bring us your ambition. We will bring the experience, the
                      plan and the energy to make it happen. Let us grow
                      together.
                    </p>
                  </div>

                  <p className="pt-2 text-sm sm:text-base font-semibold text-[#1E1B16]">
                    Suganya Gladies AX
                    <span className="block text-xs sm:text-sm font-normal text-[#7C5B0C]">
                      Founder &amp; CEO, Gnosis Global
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recognitions */}
      <section
        id="recognitions"
        className="scroll-mt-28 lg:scroll-mt-32 py-16 sm:py-20 bg-[#FAF8F2] border-y border-[#E8DFC5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              Impact &amp; Recognition
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#061b47] leading-tight mb-3">
              National Reach &amp; Recognitions
            </h2>
            <p className="text-sm sm:text-base text-[#5A5346] leading-relaxed">
              National reach, state-wide depth. Work that ran through government
              bodies, ecosystem enablers and leading institutions — and the
              outcomes it produced for students, faculty and campuses.
            </p>
          </div>

          <div className="clay-shadow mb-10 rounded-3xl border-2 border-[#C9A227] bg-[#FBF6E6] px-5 py-6 sm:px-8">
            <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 text-center">
              {[
                ["13+", "Years across education, incubation and innovation"],
                ["17,158+", "School students taken from idea to prototype"],
                ["20+", "Schools and campuses reached across India"],
                ["40+", "Faculty trainers equipped through FDPs"],
                ["24", "Institutes in the TNSCST IPR Cell"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-display text-3xl font-bold text-[#7C5B0C]">
                    {value}
                  </dt>
                  <dd className="mt-1 text-xs sm:text-sm text-[#5A5346] leading-snug">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:gap-6 xl:grid-cols-3">
            {RECOGNITIONS.map((r) => (
              <div
                key={r.title}
                className="clay-shadow bg-white border-2 border-[#C9A227] rounded-2xl p-3.5 sm:p-6 flex flex-col"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <div className="w-14 h-14 sm:w-[76px] sm:h-[76px] rounded-2xl bg-white border-2 border-[#E8DFC5] flex items-center justify-center shrink-0 shadow-[0_6px_14px_rgba(6,27,71,0.10)]">
                    <Image
                      src={r.icon}
                      alt=""
                      width={56}
                      height={56}
                      className="w-10 h-10 sm:w-14 sm:h-14 object-contain"
                    />
                  </div>
                  <div className="inline-flex items-center gap-1 text-[9px] sm:text-[11px] font-bold uppercase tracking-wider px-2 sm:px-2.5 py-1 rounded-full bg-[#FBF6E6] text-[#7C5B0C] border border-[#DFD1A7]">
                    <Award className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C9A227] shrink-0" />
                    {r.badge}
                  </div>
                </div>
                <h3 className="font-display text-base sm:text-xl font-bold text-[#1E1B16] leading-snug">
                  {r.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Impact */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="clay-shadow relative overflow-hidden rounded-[2rem] bg-[#061b47] text-white border-2 border-[#C9A227] px-6 py-12 sm:px-12 sm:py-16 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#C9A227]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-[#2F6BFF]/20 blur-3xl"
            />
            <div className="relative space-y-4">
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/10 border border-[#E5C158]/60">
                <HeartHandshake className="w-7 h-7 text-[#E5C158]" />
              </span>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5C158]">
                A Noble Cause
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight max-w-3xl mx-auto">
                Let Every Child Dream Out Loud — Without Any Fear of the Crowd.
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl mx-auto">
                Before the strategy decks, Suganya is a social activist and
                educationist supporting two NGOs working on girl-child education
                and leading campaigns for girls&apos; access to schooling.
              </p>
              <div className="pt-4">
                <Link
                  href="/contact"
                  className="clay-btn inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                >
                  Connect With Suganya <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
