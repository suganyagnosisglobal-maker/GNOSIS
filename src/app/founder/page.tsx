import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Check, HeartHandshake, ExternalLink, Mail } from "lucide-react";
import { SITE_CONFIG, FOUNDER_CHAPTERS, RECOGNITIONS } from "@/data/gnosis";

const LEADERSHIP = [
  {
    name: "Suganya Gladies",
    role: "Founder and CEO",
    photo: "/images/founder/suganya-gladies.webp",
    photoClass: "object-[center_25%]",
  },
  {
    name: "Mr. SathishKumar Elangovan",
    role: "CBO - Chief Business Officer",
    photo: "/images/team/sathishkumar-elangovan.webp",
    photoClass: "",
  },
  {
    name: "Dr. Devandran",
    role: "Chief Partnerships Officer (CPO)",
    photo: "/images/team/devandran.webp",
    photoClass: "",
  },
];

const ADDITIONAL_LEADERS = [
  {
    id: "sathishkumar-elangovan",
    eyebrow: "Our Chief Business Officer",
    name: "Mr. SathishKumar Elangovan",
    roleLine:
      "Chief Business Officer, GNOSIS Global | Business Growth & Institutional Engagement",
    photo: "/images/team/sathishkumar-elangovan.webp",
    alt: "Mr. SathishKumar Elangovan, Chief Business Officer at GNOSIS Global",
    bio: [
      "Mr. SathishKumar Elangovan serves as Chief Business Officer at GNOSIS Global, working closely with schools, colleges and universities to understand their priorities and turn them into focused engagements. He helps institutional leaders see where strategic advisory and international partnerships can make the biggest difference for their students, faculty and campuses.",
      "His role connects institutional goals with the right GNOSIS Global programmes — from faculty development and innovation advisory to global immersion and university partnerships. By building long-term relationships and shaping proposals around each campus's context and budget, he helps partner institutions move from a first conversation to measurable outcomes.",
    ],
    focus: [
      "Institutional business development",
      "School and college partnerships",
      "Programme design and proposals",
      "Long-term partner relationships",
    ],
  },
  {
    id: "devandran",
    eyebrow: "Our Chief Partnerships Officer",
    name: "Dr. Devandran",
    roleLine:
      "Chief Partnerships Officer (CPO), GNOSIS Global | Global Alliances & University Partnerships",
    photo: "/images/team/devandran.webp",
    alt: "Dr. Devandran, Chief Partnerships Officer at GNOSIS Global",
    bio: [
      "Dr. Devandran is Chief Partnerships Officer at GNOSIS Global, leading the development of the organisation's international university and industry network. He works with partner institutions and campuses to identify collaborations that fit their academic goals, departments and students.",
      "His role covers partner outreach, relationship management and alliance building — supporting MoUs, student and faculty exchanges, global immersion programmes and overseas internships. By keeping academic fit and quality at the centre of every partnership, he helps GNOSIS Global give institutions a network they can rely on.",
    ],
    focus: [
      "International university partnerships",
      "Industry and ecosystem alliances",
      "MoUs and collaboration frameworks",
      "Partner outreach and relationship management",
    ],
  },
];

function LeaderProfile({
  leader,
}: {
  leader: (typeof ADDITIONAL_LEADERS)[number];
}) {
  return (
    <section
      id={leader.id}
      className="scroll-mt-28 lg:scroll-mt-32 bg-white border-b border-[#E8DFC5] py-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:float-left md:mr-8 lg:mr-12 mb-7 md:mb-4 w-full md:w-[260px] lg:w-[300px] xl:w-[340px]">
          <div className="relative w-full max-w-[300px] md:max-w-none mx-auto aspect-[5/6] rounded-3xl overflow-hidden bg-gradient-to-br from-[#FBF6E6] via-white to-[#EFE0C4] border border-[#E8DFC5] shadow-[0_12px_30px_rgba(6,27,71,0.12)]">
            <Image
              src={leader.photo}
              alt={leader.alt}
              fill
              sizes="(min-width: 1280px) 340px, (min-width: 1024px) 300px, (min-width: 768px) 260px, 300px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-2">
          {leader.eyebrow}
        </div>
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1E1B16] leading-[1.1]">
          {leader.name}
        </h2>
        <p className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#1E1B16]">
          {leader.roleLine}
        </p>
        <div className="mt-5 space-y-4 text-base sm:text-lg text-[#5A5346] leading-relaxed">
          {leader.bio.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        <div className="clear-both" />

        <div className="mt-10 bg-white border-2 border-[#C9A227] rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-7 items-center">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-4">
              Focus Areas
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm sm:text-base text-[#1E1B16]">
              {leader.focus.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="shrink-0 mt-1 w-5 h-5 rounded-full bg-[#C9A227] text-white flex items-center justify-center">
                    <Check className="w-3 h-3" strokeWidth={3.5} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap lg:flex-col gap-3">
            <Link
              href="/contact"
              className="clay-btn inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7414] focus-visible:ring-offset-2"
            >
              Connect With Our Team <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="clay-btn-light inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7414] focus-visible:ring-offset-2"
            >
              <Mail className="w-4 h-4 shrink-0" />
              Email GNOSIS Global
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export const metadata = {
  title: "Founder — Suganya Gladies AX | GNOSIS Global",
  description:
    "Meet Suganya Gladies AX, Founder & Institutional Strategist at GNOSIS Global — 13+ years across education, DST-supported incubation, TNSCST IPR Cell, and international alliances.",
};

export default function FounderPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      {/* Page Header */}
      <section className="bg-white">
        <Image
          src="/images/hero/gnosis-global-about-header.webp"
          alt="GNOSIS Global — Your Trusted Educational Partner, with students walking through a university campus"
          width={1920}
          height={1080}
          priority
          sizes="100vw"
          className="block w-full h-auto"
        />
      </section>

      {/* Global Journey */}
      <section id="global-journey" className="bg-white border-b border-[#E8DFC5] py-14 sm:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-12 xl:gap-16 items-start">
            <div className="grid grid-cols-[0.92fr_1fr] gap-3 sm:gap-4 lg:gap-5 items-center w-full max-w-[540px] mx-auto lg:max-w-none">
              <div className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-[#F3EBDD] shadow-[0_10px_28px_rgba(6,27,71,0.10)]">
                <Image
                  src="/images/founder/gnosis-global-institutional-planning.webp"
                  alt="A young woman at a sunlit desk, resting her chin on her hand beside an open notebook and laptop"
                  fill
                  sizes="(min-width: 1024px) 245px, (min-width: 640px) 230px, 45vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-3 sm:gap-4">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#F3EBDD] shadow-[0_10px_28px_rgba(6,27,71,0.10)]">
                  <Image
                    src="/images/founder/gnosis-global-students-global-pathways.webp"
                    alt="Two students smiling together while working on a laptop and notebook at a wooden table"
                    fill
                    sizes="(min-width: 1024px) 265px, (min-width: 640px) 250px, 49vw"
                    className="object-cover"
                  />
                </div>
                <div className="bg-[#061b47] text-white rounded-2xl px-3 py-2.5 sm:px-5 sm:py-4 flex items-center gap-2.5 sm:gap-4">
                  <span className="font-display text-2xl sm:text-4xl lg:text-[40px] font-bold leading-none whitespace-nowrap">
                    13+
                  </span>
                  <span className="w-px self-stretch bg-white/20" aria-hidden="true" />
                  <span className="text-[10px] sm:text-xs lg:text-sm leading-snug font-medium text-white/85">
                    <span className="block">Years of</span>
                    <span className="block">Experience</span>
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl sm:text-[26px] lg:text-[26px] xl:text-[28px] font-bold text-[#061b47] leading-[1.3]">
                Every global journey begins with one simple thought:
                &ldquo;Where do I even start?&rdquo;
              </h2>
              <div className="mt-5 space-y-4 text-sm sm:text-base text-[#5A5346] leading-relaxed">
                <p>
                  That&rsquo;s where GNOSIS Global comes in. Built on 13+ years
                  across classrooms, incubators and international partnerships,
                  we help institutions and students move from uncertainty to
                  clear direction &mdash; and from plans on paper to real global
                  outcomes.
                </p>
                <p>
                  What makes GNOSIS Global different is our focus on
                  preparation, not just processing. As institutional
                  strategists and international partnership facilitators, we
                  work closely with leadership, faculty and students to
                  understand their goals, map the right opportunities and build
                  partnerships that fit their context and budget. Our team
                  researches every option against your exact requirements and
                  structures a clear pathway that gives you a complete
                  360&deg; view of each programme.
                </p>
              </div>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {[
                  "Strategic Institutional Advisory",
                  "Vetted Global University Network",
                  "End-to-End MoU Facilitation",
                  "Global Immersion & Exchange",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5"
                      strokeWidth={2.75}
                    />
                    <span className="text-sm sm:text-[15px] font-semibold text-[#1E1B16] leading-snug">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-12 pt-8 border-t border-[#E8DFC5] font-display text-lg sm:text-xl lg:text-2xl font-bold text-[#061b47] max-w-4xl">
            At GNOSIS Global, your global journey doesn&rsquo;t start with
            forms. It starts with a conversation.
          </p>
        </div>
      </section>

      {/* Leadership Team */}
      <section id="leadership" className="scroll-mt-28 lg:scroll-mt-32 bg-white border-b border-[#E8DFC5] py-14 sm:py-16 lg:py-20">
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
                      className={`object-cover ${member.photoClass}`}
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

      {/* Founder Profile */}
      <section id="founder" className="scroll-mt-28 lg:scroll-mt-32 bg-white border-b border-[#E8DFC5] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="md:float-left md:mr-8 lg:mr-12 mb-7 md:mb-4 w-full md:w-[260px] lg:w-[300px] xl:w-[340px]">
            <div className="relative w-full max-w-[300px] md:max-w-none mx-auto aspect-[5/6] rounded-3xl overflow-hidden bg-gradient-to-br from-[#FBF6E6] via-white to-[#EFE0C4] border border-[#E8DFC5] shadow-[0_12px_30px_rgba(6,27,71,0.12)]">
              <Image
                src="/images/founder/suganya-gladies.webp"
                alt="Suganya Gladies AX, Founder and CEO of GNOSIS Global"
                fill
                sizes="(min-width: 1280px) 340px, (min-width: 1024px) 300px, (min-width: 768px) 260px, 300px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-2">
            Our Founder
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E1B16] leading-[1.1]">
            {SITE_CONFIG.founder}
          </h1>
          <p className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#1E1B16]">
            Founder and CEO, GNOSIS Global | Institutional Strategist
          </p>
          <div className="mt-5 space-y-4 text-base sm:text-lg text-[#5A5346] leading-relaxed">
            <p>
              Suganya Gladies AX has worked on both sides of the table: teaching
              inside an institution and building the ecosystems that support it.
              With 13+ years across education, incubation, and innovation, she
              founded GNOSIS Global to connect campuses with strategy and
              international partnerships that deliver measurable outcomes.
            </p>
            <p>
              Her journey spans the BPO call floor, the classroom, a
              DST-supported incubator and the TNSCST IPR Cell across 24
              institutes. Her work has been recognised by the ISRO Chairman for
              the IDEA initiative, and she has served four times on the Smart
              India Hackathon national jury.
            </p>
          </div>

          <div className="clear-both" />

          <div className="mt-10 bg-white border-2 border-[#C9A227] rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-7 items-center">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-4">
                At A Glance
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm sm:text-base text-[#1E1B16]">
                {[
                  { strong: "13+ Years", rest: " in education & innovation" },
                  { strong: "17,158", rest: " school students mentored" },
                  { strong: "15,798", rest: " college students mentored" },
                  { strong: "25 FDPs", rest: " & 274 speaking stages" },
                  { strong: "ISRO Chairman", rest: " recognised IDEA initiative" },
                  { strong: "4×", rest: " Smart India Hackathon National Jury" },
                ].map((fact) => (
                  <li key={fact.strong} className="flex items-start gap-2.5">
                    <span className="shrink-0 mt-1 w-5 h-5 rounded-full bg-[#C9A227] text-white flex items-center justify-center">
                      <Check className="w-3 h-3" strokeWidth={3.5} />
                    </span>
                    <span>
                      <strong className="text-[#061b47]">{fact.strong}</strong>
                      {fact.rest}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap lg:flex-col gap-3">
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-btn inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7414] focus-visible:ring-offset-2"
              >
                <ExternalLink className="w-4 h-4" />
                Connect on LinkedIn
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="clay-btn-light inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7414] focus-visible:ring-offset-2"
              >
                <Mail className="w-4 h-4" />
                Email Suganya
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Profiles */}
      {ADDITIONAL_LEADERS.map((leader) => (
        <LeaderProfile key={leader.id} leader={leader} />
      ))}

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
