import Link from "next/link";
import Image from "next/image";
import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import { PARTNER_COLLEGES } from "@/data/gnosis";
import FundingReadinessForm from "@/components/FundingReadinessForm";

export const metadata = {
  title: "Colleges and Universities & Faculty Development Programs (FDPs) — GNOSIS Global",
  description:
    "Institutional strategy, incubation & IPR cells, startup funding pathways (IVP, SISFS, CSR), and 1–5 day Faculty Development Programs for colleges and universities.",
};

const ADVISORY = [
  {
    icon: "/images/services/icons/colleges-advisory-strategy-ecosystems.webp",
    title: "Institutional Strategy & Innovation Ecosystem",
    desc: "Campus Innovation Pipelines, Pre-incubation Frameworks, Research-led Internships, R&D and IPR Cells, with documented outcomes for NAAC Criteria 3 & NIRF Ranking.",
  },
  {
    icon: "/images/services/icons/colleges-advisory-rnd-ipr-cells.webp",
    title: "R&D & IPR Cells",
    desc: "Setting up and running an IPR cell: disclosure processes, patent and GI filings, faculty/student awareness, and state-council reporting.",
  },
  {
    icon: "/images/services/icons/colleges-advisory-funding-pathways.webp",
    title: "Startup Funding Pathways & Grants",
    desc: "Funding for the campus startup ecosystem: IVP, SISFS, grants, and CSR. Eligibility, application strategy, pitch readiness, and follow-through.",
  },
  {
    icon: "/images/services/icons/colleges-advisory-keynotes-jury.webp",
    title: "Ideathons, Hackathons, Cohorts, Keynotes, Seminars, Workshops & Bootcamps",
    desc: "End-to-end event and cohort design for campuses: ideathons, hackathons, structured cohorts, keynotes, seminars, workshops, and bootcamps.",
  },
];

const PROCESS_STEPS = [
  { icon: "/images/services/icons/colleges-flow-idea-to-impact.svg", label: "Idea to Impact" },
  { icon: "/images/services/icons/colleges-flow-prototype.svg", label: "Prototype Development" },
  { icon: "/images/services/icons/colleges-flow-fundraising.svg", label: "Fundraising" },
  { icon: "/images/services/icons/colleges-flow-startup.svg", label: "Startup" },
];

const FDP_MODULES = [
  { icon: "/images/services/icons/fdp-innovation-pedagogy.svg", title: "Innovation Pedagogy & Design Thinking" },
  { icon: "/images/services/icons/fdp-research-ipr.svg", title: "Research, IPR Literacy & Patent Culture" },
  { icon: "/images/services/icons/fdp-startup-trl.svg", title: "Student Startup Mentoring & TRL Coaching" },
  { icon: "/images/services/icons/fdp-outcome-grants.svg", title: "Outcome-Based Ecosystem & Grant Readiness" },
];

const GALLERY = [
  {
    src: "/images/colleges/gallery/college-gallery-01.jpg",
    caption: "Launch of the innovation programme at NGI TBI",
    alt: "A group of dignitaries at the launch of an innovation programme at NGI TBI, holding the programme booklet",
  },
  {
    src: "/images/colleges/gallery/college-gallery-02.jpg",
    caption: "Felicitation at NGI TBI",
    alt: "Four team members at NGI TBI with a wrapped gift being presented in front of the NGI TBI and NSTEDB logos",
  },
  {
    src: "/images/colleges/gallery/college-gallery-03.jpg",
    caption: "With the team at Nehru Group of Institutions TBI",
    alt: "Five team members standing in front of the Nehru Group of Institutions Technology Business Incubator wall",
  },
  {
    src: "/images/colleges/gallery/college-gallery-04.jpg",
    caption: "Workshop session in progress",
    alt: "Students seated in a college hall during a workshop, with speakers at the front",
  },
  {
    src: "/images/colleges/gallery/college-gallery-05.jpg",
    caption: "Students and faculty at a campus session",
    alt: "A large group of students and faculty seated together in a red-brick college hall",
  },
  {
    src: "/images/colleges/gallery/college-gallery-06.jpg",
    caption: "At SSN Incubation Foundation",
    alt: "Seven team members standing in front of the SSN Incubation Foundation banner",
  },
  {
    src: "/images/colleges/gallery/college-gallery-07.jpg",
    caption: "Students collaborating on an idea",
    alt: "A group of students sitting in a circle on the floor, working together on an idea",
  },
  {
    src: "/images/colleges/gallery/college-gallery-08.jpg",
    caption: "Hands-on prototyping session",
    alt: "Students gathered around a desktop computer while a mentor guides them through a session",
  },
  {
    src: "/images/colleges/gallery/college-gallery-09.jpg",
    caption: "At PSGCAS Centre for Innovation & Entrepreneurship",
    alt: "Three team members standing beneath the PSGCAS Centre for Innovation, Incubation & Entrepreneurship sign",
  },
  {
    src: "/images/colleges/gallery/college-gallery-10.jpg",
    caption: "At Amrita Vishwa Vidyapeetham",
    alt: "Three team members standing in front of the Amrita Vishwa Vidyapeetham rankings banner",
  },
  {
    src: "/images/colleges/gallery/college-gallery-11.jpg",
    caption: "With the team at VELS",
    alt: "Four team members standing in front of the VELS sign",
  },
  {
    src: "/images/colleges/gallery/college-gallery-12.jpg",
    caption: "With the team at MSAJCE",
    alt: "Three team members standing beside the MSAJCE intake board in an office",
  },
  {
    src: "/images/colleges/gallery/college-gallery-13.jpg",
    caption: "Mentoring students at the incubator",
    alt: "A mentor speaking with a group of students during a session in an incubation space",
  },
  {
    src: "/images/colleges/gallery/college-gallery-14.jpg",
    caption: "Students exploring a project demo",
    alt: "Students gathered around a desk watching a project demonstration",
  },
  {
    src: "/images/colleges/gallery/college-gallery-15.jpg",
    caption: "Innovation session at Erode Sengunthar Engineering College",
    alt: "A speaker addressing students and faculty in a packed college auditorium in Erode",
  },
];

export default function CollegesPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      <section className="relative isolate flex min-h-[calc(100svh-6.25rem)] sm:min-h-[calc(100svh-6.75rem)] items-center overflow-hidden bg-[#061b47]">
        <Image
          src="/images/hero/gnosis-global-colleges-collaborative-innovation.webp"
          alt="Faculty members and students collaborating with a laptop on a college campus, with innovation, research and growth icons above them"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_35%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#041635]/95 via-[#041635]/65 to-[#041635]/10"
        />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#E5C158] mb-2">
              Our Services &bull; Colleges and Universities
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold text-white leading-[1.1] drop-shadow-[0_2px_12px_rgba(4,22,59,0.55)]">
              Strengthening Higher Education{" "}
              <span className="block text-[#E5C158]">From Within.</span>
            </h1>
            <div className="mt-5 flex items-center max-w-xs">
              <span className="h-1 w-24 bg-[#C9A227] rounded-l-full" />
              <span className="h-[3px] flex-1 bg-white/85 rounded-r-full" />
            </div>
            <p className="mt-5 text-base sm:text-lg text-white/90 max-w-2xl">
              We work with Principals, Deans, IQAC, and IIC teams to build
              incubation pipelines, R&amp;D and IPR cells, funding readiness, and
              high-impact Faculty Development Programs.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold">
              {[
                "15,798 College Students Mentored",
                "25 FDPs Delivered",
                "40+ NIT & College Trainers",
                "24-Institute TNSCST IPR Cell",
              ].map((badge) => (
                <span
                  key={badge}
                  className="px-4 py-2 rounded-full bg-[#C9A227] text-white shadow-[inset_3px_3px_6px_rgba(255,255,255,0.45),inset_-3px_-3px_6px_rgba(124,91,12,0.55),0_8px_18px_rgba(4,22,59,0.4)]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Institutional Advisory */}
          <h2 className="font-display text-3xl font-bold text-[#1E1B16] mb-8">
            Institutional Advisory &amp; Ecosystem Setups
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-16">
            {ADVISORY.map((item) => (
              <div
                key={item.title}
                className="clay-shadow bg-white border-2 border-[#C9A227] rounded-2xl p-7 flex flex-col items-center text-center"
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={80}
                  height={80}
                  className="w-16 h-16 sm:w-20 sm:h-20 object-contain mb-3"
                />
                <h3 className="font-display text-2xl font-bold text-[#1E1B16] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5A5346] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Process Flow */}
          <div className="clay-shadow bg-white border-2 border-[#C9A227] rounded-3xl p-7 sm:p-9 mb-16">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              Process Flow
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16] mb-6">
              From Idea to Startup
            </h2>
            <ol className="flex flex-col md:flex-row md:items-stretch gap-3 md:gap-4">
              {PROCESS_STEPS.map((step, idx) => (
                <Fragment key={step.label}>
                  <li className="flex-1 min-w-0 flex flex-col items-center justify-center text-center gap-2 py-2">
                    <Image
                      src={step.icon}
                      alt=""
                      width={112}
                      height={112}
                      className="w-20 h-20 sm:w-24 sm:h-24 object-contain"
                    />
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A7414]">
                      Step 0{idx + 1}
                    </span>
                    <span className="font-display text-base sm:text-lg font-bold text-[#1E1B16] leading-snug max-w-[220px]">
                      {step.label}
                    </span>
                  </li>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <li
                      aria-hidden="true"
                      className="flex items-center justify-center text-[#C9A227] shrink-0"
                    >
                      <ArrowRight className="w-6 h-6 rotate-90 md:rotate-0" />
                    </li>
                  )}
                </Fragment>
              ))}
            </ol>
          </div>

          {/* Core Offerings */}
          <div className="mb-16">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              Core Offerings
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16] mb-6">
              Two Core Tracks
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {/* For Students */}
              <div className="clay-shadow bg-[#F5E9D3] border-2 border-[#C9A227] rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-4">
                  <Image
                    src="/images/services/icons/schools-track-student-cohort.svg"
                    alt=""
                    width={80}
                    height={80}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0"
                  />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414]">
                      For Students
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#1E1B16]">
                      Cohort
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-[#5A5346] leading-relaxed mb-6">
                  <strong className="font-semibold text-[#1E1B16]">3-month / 6-month</strong>{" "}
                  structured program that takes students from a random idea to a
                  prototype and competition readiness.
                </p>

                <h3 className="font-display text-xl font-bold text-[#1E1B16] mb-2">
                  Funding Readiness
                </h3>
                <p className="text-sm text-[#5A5346] leading-relaxed mb-4">
                  Share your project idea and book a free initial 1-on-1 session.
                  We review your idea and call you to plan the next step.
                </p>
                <FundingReadinessForm />
              </div>

              {/* For Faculty */}
              <div className="clay-shadow bg-[#F5E9D3] border-2 border-[#C9A227] rounded-2xl p-7 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <Image
                    src="/images/services/icons/schools-track-faculty-fdp.svg"
                    alt=""
                    width={80}
                    height={80}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0"
                  />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414]">
                      For Faculty
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#1E1B16]">
                      FDP (Faculty Development Program)
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-[#5A5346] leading-relaxed mb-5">
                  <strong className="font-semibold text-[#1E1B16]">1-day, 3-day, or 5-day</strong>{" "}
                  Faculty Development Program that turns educators into mentors
                  for student startups and research.
                </p>
                <ul className="space-y-2.5 mb-6">
                  {FDP_MODULES.map((mod, idx) => (
                    <li
                      key={mod.title}
                      className="flex items-center gap-3 bg-white border border-[#E8DFC5] rounded-xl px-4 py-2.5 text-sm font-semibold text-[#1E1B16]"
                    >
                      <Image
                        src={mod.icon}
                        alt=""
                        width={36}
                        height={36}
                        className="w-8 h-8 object-contain shrink-0"
                      />
                      <span>
                        <span className="text-[#C9A227] font-bold mr-1.5">0{idx + 1}</span>
                        {mod.title}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="#fdp"
                  className="mt-auto inline-flex items-center justify-center gap-2 gold-gradient-bg text-white text-sm font-semibold px-5 py-3 rounded-xl hover:opacity-95"
                >
                  View FDP Details <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Dedicated FDP Spotlight */}
          <div
            id="fdp"
            className="clay-shadow scroll-mt-24 bg-[#FBF6E6] border-2 border-[#C9A227] rounded-3xl p-8 sm:p-10 mb-16"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-white bg-[#C9A227] px-4 py-2 rounded-full shadow-[inset_3px_3px_6px_rgba(255,255,255,0.45),inset_-3px_-3px_6px_rgba(124,91,12,0.55),0_8px_18px_rgba(154,116,20,0.35)]">
                Flagship Offering &bull; Faculty Development Programs (FDPs)
              </span>
              <span className="inline-flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-[#7C5B0C]">
                <span className="inline-flex items-center gap-1.5">
                  <Image
                    src="/images/services/icons/colleges-fdp-award.webp"
                    alt=""
                    width={28}
                    height={28}
                    className="w-7 h-7 object-contain"
                  />
                  25 FDPs Delivered
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Image
                    src="/images/services/icons/colleges-fdp-trainers.webp"
                    alt=""
                    width={28}
                    height={28}
                    className="w-7 h-7 object-contain"
                  />
                  40+ Trainers Equipped
                </span>
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1B16] mb-3">
              Train the Faculty. Multiply the Impact.
            </h2>
            <p className="text-sm sm:text-base text-[#5A5346] max-w-3xl mb-8 leading-relaxed">
              Faculty Development Programmes turn educators into mentors, so a
              campus can carry its own students from idea to prototype and IP
              long after our session ends. One trained faculty member reaches
              every cohort that follows.
            </p>

            <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-8">
              {FDP_MODULES.map((mod, idx) => (
                <div key={mod.title} className="contents">
                  <div className="clay-shadow flex-1 bg-white border-2 border-[#C9A227] rounded-xl p-5 flex flex-col items-center text-center">
                    <Image
                      src={mod.icon}
                      alt=""
                      width={64}
                      height={64}
                      className="w-14 h-14 sm:w-16 sm:h-16 object-contain mb-2"
                    />
                    <div className="text-xs font-bold text-[#C9A227] mb-1">
                      Module 0{idx + 1}
                    </div>
                    <div className="font-semibold text-sm text-[#1E1B16]">{mod.title}</div>
                  </div>
                  {idx < FDP_MODULES.length - 1 && (
                    <>
                      <ArrowRight className="hidden lg:block w-6 h-6 shrink-0 text-[#C9A227]" />
                      <ArrowRight className="lg:hidden w-6 h-6 mx-auto rotate-90 text-[#C9A227]" />
                    </>
                  )}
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
          <div
            className="mb-12 overflow-hidden"
            style={{ fontFamily: "var(--font-marquee), system-ui, sans-serif" }}
          >
            <div className="flex flex-col items-center text-center mb-8">
              <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
                Partner Institutions
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16]">
                Colleges &amp; Universities Engaged
              </h3>
              <p className="text-xs sm:text-sm text-[#5A5346] mt-1.5 max-w-xl">
                19+ partner colleges &amp; groups engaged through FDPs, incubation, IPR cells &amp; global programmes
              </p>
            </div>
            <div className="marquee-viewport marquee-fade relative w-full overflow-hidden">
              <div className="marquee-track-slow items-center">
                {[...PARTNER_COLLEGES, ...PARTNER_COLLEGES].map((college, idx) => (
                  <Link
                    key={`${college}-${idx}`}
                    href="/contact?type=college"
                    className="flex items-center shrink-0 group select-none rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] focus-visible:ring-offset-2"
                  >
                    <div className="text-center px-8 sm:px-12">
                      <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1B16]/80 group-hover:text-[#9A7414] transition-colors whitespace-nowrap">
                        {college}
                      </div>
                      <div className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A5346]/75 whitespace-nowrap">
                        Partner Institution
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#C9A227] shrink-0"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* College Gallery */}
          <div className="mb-16">
            <div className="mb-9 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
                  College gallery
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16]">
                  Programmes, Events &amp; MoU Signings
                </h3>
              </div>
              <p className="max-w-md text-sm text-[#5A5346]">
                FDPs, campus sessions and incubation visits from the work behind
                Gnosis Global.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {GALLERY.map((photo, i) => (
                <figure
                  key={photo.src}
                  className={`group relative overflow-hidden rounded-2xl bg-[#F1EBDD] shadow-[0_8px_20px_rgba(6,27,71,0.08)] ${
                    i === 0
                      ? "h-64 sm:col-span-2 sm:row-span-2 sm:h-auto"
                      : "h-56 lg:h-[212px]"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={
                      i === 0
                        ? "(min-width: 1024px) 50vw, (min-width: 640px) 100vw, 100vw"
                        : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    }
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#041635]/90 via-[#041635]/40 to-transparent px-4 pb-3 pt-10 text-[13px] font-semibold leading-snug text-white">
                    {photo.caption}
                  </figcaption>
                </figure>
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
