import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import JourneyEarthOrbit from "@/components/JourneyEarthOrbit";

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
    role: "Director of Institutional Partnerships",
    photo: "/images/team/devandran.webp",
    photoClass: "",
  },
];

type LeaderProfileData = {
  id: string;
  eyebrow: string;
  name: string;
  roleLine: string;
  photo: string;
  alt: string;
  bio: string[];
  cta?: { href: string; label: string };
};

const ADDITIONAL_LEADERS: LeaderProfileData[] = [
  {
    id: "suganya-gladies",
    eyebrow: "Our Founder",
    name: "Suganya Gladies",
    roleLine:
      "Founder and CEO, GNOSIS Global | Institutional Strategist",
    photo: "/images/founder/suganya-gladies.webp",
    alt: "Suganya Gladies, Founder and CEO of GNOSIS Global",
    bio: [
      "Suganya Gladies has worked on both sides of the table: teaching inside an institution and building the ecosystems that support it. With 13+ years across education, incubation and innovation, she founded GNOSIS Global to connect campuses with strategy and international partnerships that deliver measurable outcomes.",
      "Her journey spans the BPO call floor, the classroom, a DST-supported incubator and the TNSCST IPR Cell across 24 institutes. Her work has been recognised by the ISRO Chairman for the IDEA initiative, and she has served four times on the Smart India Hackathon national jury.",
    ],
    cta: { href: "/founder", label: "Read Founder's Story" },
  },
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
  },
  {
    id: "devandran",
    eyebrow: "Our Director of Institutional Partnerships",
    name: "Dr. Devandran",
    roleLine:
      "Director of Institutional Partnerships, GNOSIS Global | Global Alliances & University Partnerships",
    photo: "/images/team/devandran.webp",
    alt: "Dr. Devandran, Director of Institutional Partnerships at GNOSIS Global",
    bio: [
      "Dr. Devandran is Director of Institutional Partnerships at GNOSIS Global, leading the development of the organisation's international university and industry network. He works with partner institutions and campuses to identify collaborations that fit their academic goals, departments and students.",
      "His role covers partner outreach, relationship management and alliance building — supporting MoUs, student and faculty exchanges, global immersion programmes and overseas internships. By keeping academic fit and quality at the centre of every partnership, he helps GNOSIS Global give institutions a network they can rely on.",
    ],
  },
];

const WHAT_WE_DO = [
  {
    icon: "/images/what-we-do/strategic-advisory.svg",
    title: "Strategic Institutional Advisory",
    description:
      "Institutional strategy, innovation and incubation, R&D and IPR cells, and funding pathways shaped around your campus priorities.",
  },
  {
    icon: "/images/what-we-do/global-university-partnerships.svg",
    title: "Global University Partnerships",
    description:
      "Vetted university partners across 7 countries — from the first conversation and MoU to joint programmes and transnational education.",
  },
  {
    icon: "/images/what-we-do/global-immersion-exchange.svg",
    title: "Global Immersion & Exchange",
    description:
      "Short-term global immersion, student and faculty exchange, and international conferences that broaden academic perspective.",
  },
  {
    icon: "/images/what-we-do/overseas-internships-placements.svg",
    title: "Overseas Internships & Placements",
    description:
      "Industry-linked internships and placement pathways abroad for final-year students and placement cells.",
  },
  {
    icon: "/images/what-we-do/faculty-development-programmes.svg",
    title: "Faculty Development Programmes",
    description:
      "Hands-on FDPs in innovation pedagogy, research and IPR literacy, student startup mentoring and funding pathways.",
  },
  {
    icon: "/images/what-we-do/study-abroad-language-training.svg",
    title: "Study Abroad & Language Training",
    description:
      "Course and university guidance, admissions support and German language training linked to study pathways in Germany.",
  },
];

function LeaderProfile({ leader }: { leader: LeaderProfileData }) {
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
        {leader.cta && (
          <Link
            href={leader.cta.href}
            className="clay-btn mt-6 inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7414] focus-visible:ring-offset-2"
          >
            {leader.cta.label} <ArrowRight className="w-4 h-4" />
          </Link>
        )}

        <div className="clear-both" />
      </div>
    </section>
  );
}

export const metadata = {
  title: "About Us — Leaders Behind GNOSIS | GNOSIS Global",
  description:
    "Meet the leaders behind GNOSIS Global and explore our institutional advisory, global university partnerships and programmes for schools, colleges and universities.",
};

export default function AboutPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      {/* Page Header */}
      <section className="bg-white">
        <Image
          src="/images/hero/gnosis-global-about-header.png"
          alt="GNOSIS Global — Your Trusted Educational Partner, with students walking through a university campus"
          width={2048}
          height={1152}
          unoptimized
          priority
          sizes="100vw"
          className="block w-full h-auto"
        />
        <h1 className="sr-only">About GNOSIS Global</h1>
      </section>

      {/* Global Journey */}
      <section id="global-journey" className="overflow-hidden bg-white border-b border-[#E8DFC5] py-14 sm:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-12 xl:gap-16 items-start">
            <div className="journey-stage w-full max-w-[540px] mx-auto lg:max-w-none">
              <div aria-hidden="true" className="journey-backdrop">
                <span className="journey-spark" style={{ left: "10%", bottom: "18%", animationDelay: "0s" }} />
                <span className="journey-spark" style={{ left: "88%", bottom: "30%", animationDelay: "1.2s" }} />
                <span className="journey-spark" style={{ left: "70%", bottom: "12%", animationDelay: "2.4s" }} />
                <span className="journey-spark" style={{ left: "28%", bottom: "6%", animationDelay: "3.6s" }} />
                <span className="journey-spark" style={{ left: "94%", bottom: "58%", animationDelay: "4.4s" }} />
              </div>

              <div className="relative z-10 mx-auto w-[74%] sm:w-[72%]">
                <JourneyEarthOrbit />
              </div>

              {/* Floating photo beside the Earth */}
              <div className="journey-float absolute left-0 bottom-[3%] z-20 w-[35%] max-w-[165px] aspect-[2/3] rounded-2xl overflow-hidden bg-[#F3EBDD] shadow-[0_10px_28px_rgba(6,27,71,0.16)] ring-2 ring-[#E8DFC5]">
                <Image
                  src="/images/founder/gnosis-global-institutional-planning.webp"
                  alt="A young woman at a sunlit desk, resting her chin on her hand beside an open notebook and laptop"
                  fill
                  sizes="(min-width: 1024px) 165px, (min-width: 640px) 165px, 35vw"
                  className="object-cover"
                />
                <span className="journey-sheen" />
              </div>

              {/* Floating student photo */}

              <div className="journey-float-alt absolute right-0 top-[1%] z-20 w-[33%] max-w-[155px] aspect-[3/4] rounded-2xl overflow-hidden bg-[#F3EBDD] shadow-[0_10px_28px_rgba(6,27,71,0.16)] ring-2 ring-[#E8DFC5]">
                <Image
                  src="/images/founder/gnosis-global-students-global-pathways.webp"
                  alt="Two students smiling together while working on a laptop and notebook at a wooden table"
                  fill
                  sizes="(min-width: 1024px) 155px, (min-width: 640px) 155px, 33vw"
                  className="object-cover"
                />
                <span className="journey-sheen" />
              </div>

              <div className="absolute right-[2%] bottom-[2%] z-30 bg-[#061b47] text-white rounded-2xl px-3 py-2.5 sm:px-5 sm:py-4 flex items-center gap-2.5 sm:gap-4 shadow-[0_10px_24px_rgba(6,27,71,0.3)] border-2 border-[#C9A227]">
                <span className="font-display text-2xl sm:text-3xl lg:text-[32px] font-bold leading-none whitespace-nowrap">
                  13+
                </span>
                <span className="w-px self-stretch bg-white/20" aria-hidden="true" />
                <span className="text-[10px] sm:text-xs lg:text-sm leading-snug font-medium text-white/85">
                  <span className="block">Years of</span>
                  <span className="block">Experience</span>
                </span>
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

          <div className="clay-shadow relative mt-12 max-w-4xl overflow-hidden rounded-3xl border-2 border-[#C9A227] bg-[#FBF6E6] px-6 py-7 sm:px-10 sm:py-9">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-0 select-none font-display text-8xl leading-none text-[#C9A227]/30"
            >
              &ldquo;
            </span>
            <p className="relative font-display text-lg sm:text-xl lg:text-2xl font-bold text-[#061b47] leading-snug">
              At GNOSIS Global, your global journey doesn&rsquo;t start with
              forms. It starts with a conversation.
            </p>
          </div>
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

      {/* Leadership Profiles */}
      {ADDITIONAL_LEADERS.map((leader) => (
        <LeaderProfile key={leader.id} leader={leader} />
      ))}

      {/* What We Do */}
      <section id="what-we-do" className="scroll-mt-28 lg:scroll-mt-32 bg-white border-b border-[#E8DFC5] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-3">
              What We Do
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#061b47] leading-[1.1]">
              Where Institutional Strategy Meets Global Opportunity
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#5A5346] leading-relaxed">
              Across our two pillars — Strategic Advisory and International
              Partnerships — we collaborate with schools, colleges and
              universities to turn ambition into programmes that deliver.
            </p>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            {WHAT_WE_DO.map((item) => (
              <article
                key={item.title}
                className="flex flex-col items-center text-center rounded-2xl border-2 border-[#C9A227] bg-white px-3 py-5 sm:px-7 sm:py-9 shadow-[0_8px_24px_rgba(6,27,71,0.05)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[#9A7414] hover:shadow-[0_14px_32px_rgba(6,27,71,0.10)]"
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={112}
                  height={112}
                  className="w-16 h-16 sm:w-[112px] sm:h-[112px] object-contain"
                />
                <h3 className="font-display text-lg sm:text-2xl font-bold text-[#061b47] leading-snug mt-3 sm:mt-5">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:mt-2.5 sm:text-base text-[#5A5346] leading-relaxed max-w-[36ch]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
