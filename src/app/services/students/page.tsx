import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowDown,
  Sparkles,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import CountUp from "@/components/CountUp";
import GoldIcon from "@/components/students/GoldIcons";
import type { GoldIconName } from "@/components/students/GoldIcons";
import StageTabs from "@/components/students/StageTabs";
import RevealProvider from "@/components/students/RevealProvider";
import {
  STUDENT_META,
  STUDENT_SERVICES,
  STUDENT_JOURNEY,
  MENTOR,
  COLLEGE_STEPS,
  COLLEGE_GAINS,
  STUDENT_STATS,
  STUDENT_FAQ,
  STUDENT_CONTACT,
  STUDENT_FORM_URL,
  COLLEGE_CONTACT_URL,
} from "@/data/students";

export const metadata: Metadata = STUDENT_META;

const SERVICE_ART: Record<string, string> = {
  idea: "/images/students/service-idea.png",
  cohort: "/images/students/service-cohort.png",
  funding: "/images/students/service-funding.png",
  career: "/images/students/service-career.png",
};

const GALLERY = [
  {
    src: "/images/students/school-gallery-01.jpg",
    caption: "Hands-on session with a mentor",
    alt: "A mentor helping school students at their desks during a classroom activity",
  },
  {
    src: "/images/students/school-gallery-02.jpg",
    caption: "Students working together in a circle",
    alt: "School students in uniform sitting in a circle on the floor, working in groups",
  },
  {
    src: "/images/students/school-gallery-03.jpg",
    caption: "Small-group mentoring",
    alt: "A mentor speaking with a group of students holding their notes",
  },
  {
    src: "/images/students/school-gallery-04.jpg",
    caption: "A session in the school hall",
    alt: "Students seated in a school hall during a session with a screen at the front",
  },
  {
    src: "/images/students/school-gallery-05.jpg",
    caption: "A classroom group photo",
    alt: "A group of school students in uniform standing together in a classroom",
  },
  {
    src: "/images/students/school-gallery-06.jpg",
    caption: "Celebrating student work",
    alt: "A large group of students and teachers on a stage holding certificates",
  },
  {
    src: "/images/students/school-gallery-07.jpg",
    caption: "Mentors and students in discussion",
    alt: "A mentor listening to two students holding their notebooks",
  },
  {
    src: "/images/students/school-gallery-08.jpg",
    caption: "Students and teachers together",
    alt: "Students and teachers posing together in a classroom after a session",
  },
  {
    src: "/images/students/school-gallery-09.jpg",
    caption: "Students and mentors at a school event",
    alt: "A group of students and mentors standing in front of a yellow banner",
  },
  {
    src: "/images/students/school-gallery-10.jpg",
    caption: "Student team on stage",
    alt: "A group of students in white uniforms standing together on a stage",
  },
  {
    src: "/images/students/school-gallery-11.jpg",
    caption: "An interactive session with students",
    alt: "Two speakers talking with students sitting in a hall",
  },
  {
    src: "/images/students/school-gallery-12.jpg",
    caption: "Exploring a 3D printer",
    alt: "A mentor showing students a 3D printer in a lab",
  },
  {
    src: "/images/students/school-gallery-13.jpg",
    caption: "Reviewing project work",
    alt: "Students presenting their project at a table to a teacher and a mentor",
  },
];

export default function StudentServicesPage() {
  return (
    <div className="overflow-x-clip bg-white text-[#1E1B16]">
      <RevealProvider />

      {/* 1. HERO */}
      <section className="relative isolate flex min-h-[calc(100svh-6.25rem)] items-center overflow-hidden bg-[#061b47] sm:min-h-[calc(100svh-6.75rem)]">
        <Image
          src="/images/hero/gnosis-global-education-beyond-borders.jpg"
          alt="A college student holding a passport and laptop in front of a university building"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_35%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#041635]/95 via-[#041635]/75 to-[#041635]/15"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl stu-reveal is-in">
            <div className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#E5C158]">
              On-Campus Student Services &bull; For Colleges
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.08] text-white drop-shadow-[0_2px_12px_rgba(4,22,59,0.55)] sm:text-5xl lg:text-[54px]">
              From your first idea to your next step, with a{" "}
              <span className="text-[#E5C158]">mentor beside you</span>
            </h1>
            <div className="mt-5 flex max-w-xs items-center">
              <span className="h-1 w-24 rounded-l-full bg-[#C9A227]" />
              <span className="h-[3px] flex-1 rounded-r-full bg-white/85" />
            </div>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
              Gnosis Global supports college students on their own campus. Begin
              with mentoring, move into a cohort, find funding opportunities and
              get career guidance. You can join at any stage, and we support you
              from where you are.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href={COLLEGE_CONTACT_URL}
                className="inline-flex items-center justify-center gap-2 rounded-xl gold-gradient-bg px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.3)] transition-opacity hover:opacity-95 sm:text-base"
              >
                Plan a student programme
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={STUDENT_FORM_URL}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5C158]/70 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:text-base"
              >
                Register and connect with a mentor
              </Link>
            </div>
            <p className="mt-3 text-xs text-white/65">
              Colleges plan a student programme. Students register and connect with a mentor.
            </p>
          </div>
        </div>
      </section>

      {/* 2. OUR STUDENT SERVICES */}
      <section className="bg-white py-16 sm:py-20" aria-labelledby="student-services">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center stu-reveal">
            <div className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9A7414]">
              Four stages &bull; One journey
            </div>
            <h2 id="student-services" className="font-display text-3xl font-bold text-[#061b47] sm:text-4xl">
              Our student services
            </h2>
            <p className="mt-3 text-base text-[#5A5346] sm:text-lg">
              Four stages, one journey. Start at the beginning or join at the
              stage that fits you.
            </p>
          </div>

          <div className="stu-reveal grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#E5DCC5] bg-[#E5DCC5] sm:grid-cols-2 lg:grid-cols-4">
            {STUDENT_SERVICES.map((s, i) => (
              <article
                key={s.key}
                style={{ ["--stu-delay" as string]: `${i * 90}ms` }}
                className="group flex flex-col items-center bg-white px-7 py-10 text-center transition-colors duration-300 hover:bg-[#FBF6E6]"
              >
                <Image
                  src={SERVICE_ART[s.key]}
                  alt=""
                  width={346}
                  height={328}
                  sizes="(min-width: 640px) 180px, 150px"
                  className="h-[150px] w-[150px] object-contain transition-transform duration-300 group-hover:-translate-y-1.5 sm:h-[180px] sm:w-[180px]"
                />
                <h3 className="mt-6 font-display text-xl font-bold leading-snug text-[#061b47] sm:text-[22px]">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5A5346]">{s.short}</p>
                <p className="mt-4 flex-1 text-[13px] leading-relaxed text-[#1E1B16]">
                  <span className="font-semibold text-[#7C5B0C]">Join here if: </span>
                  {s.join}
                </p>
                <Link
                  href={s.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F3D82] transition-colors group-hover:text-[#9A7414]"
                >
                  {s.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STUDENT GALLERY */}
      <section className="bg-[#FAF8F2] py-16 sm:py-20" aria-labelledby="student-gallery">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between stu-reveal">
            <div>
              <div className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9A7414]">
                Student gallery
              </div>
              <h2 id="student-gallery" className="font-display text-3xl font-bold text-[#061b47] sm:text-4xl">
                Learning in action
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#5A5346] sm:text-base">
              From idea to prototype, mentoring to career direction, students
              learn by doing on their own campus.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY.map((photo, i) => (
              <figure
                key={photo.src}
                style={{ ["--stu-delay" as string]: `${(i % 4) * 70}ms` }}
                className={`stu-reveal group relative overflow-hidden rounded-2xl bg-[#F1EBDD] shadow-[0_8px_20px_rgba(6,27,71,0.08)] ${
                  i === 0
                    ? "h-64 sm:col-span-2 sm:row-span-2 sm:h-auto"
                    : "h-56 lg:h-[212px]"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={i === 0 ? "(min-width: 1024px) 50vw, (min-width: 640px) 100vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#041635]/90 via-[#041635]/40 to-transparent px-4 pb-3 pt-10 text-[13px] font-semibold leading-snug text-white">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW THE STUDENT JOURNEY WORKS */}
      <section className="bg-white py-16 sm:py-20" aria-labelledby="student-journey">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-9 max-w-3xl text-center stu-reveal">
            <div className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9A7414]">
              The journey
            </div>
            <h2 id="student-journey" className="font-display text-3xl font-bold text-[#061b47] sm:text-4xl">
              How the student journey works
            </h2>
            <p className="mt-3 text-base text-[#5A5346] sm:text-lg">{STUDENT_JOURNEY.intro}</p>
          </div>

          <div className="stu-reveal relative overflow-hidden rounded-[26px] border border-[#D8C58B] bg-[#FBF8EF] p-2.5 shadow-[0_20px_55px_rgba(6,27,71,0.08)] sm:p-3.5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                backgroundImage: "radial-gradient(#DCC98F 1.1px, transparent 1.1px)",
                backgroundSize: "13px 13px",
              }}
            />
            <div className="relative rounded-[18px] border border-[#E2D3A3] px-3.5 py-7 sm:px-7 sm:py-9">
              <ol className="grid items-stretch gap-3.5 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1.7fr)] lg:gap-2.5">
                {STUDENT_JOURNEY.start.map((step, i) => (
                  <Fragment key={step.title}>
                    <li className="flex flex-col items-center rounded-[20px] border border-[#EFE5D0] bg-white px-5 pb-7 pt-3 text-center shadow-[0_14px_34px_rgba(6,27,71,0.09)]">
                      <Image
                        src={step.art}
                        alt={step.artAlt}
                        width={380}
                        height={340}
                        sizes="(min-width: 1024px) 280px, (min-width: 640px) 380px, 90vw"
                        className="h-[140px] w-auto object-contain sm:h-[165px]"
                      />
                      <span className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#B38B1F]">
                        Step {i + 1}
                      </span>
                      <span className="mt-1.5 font-display text-xl font-bold leading-snug text-[#061b47] sm:text-[22px]">
                        {step.title}
                      </span>
                      <span className="mt-2 max-w-[250px] text-sm leading-relaxed text-[#4A4A4A]">
                        {step.detail}
                      </span>
                    </li>
                    <li aria-hidden="true" className="flex items-center justify-center text-[#C9A227]">
                      <ArrowRight className="h-6 w-6 rotate-90 lg:h-7 lg:w-7 lg:rotate-0" strokeWidth={1.8} />
                    </li>
                  </Fragment>
                ))}
                <li className="flex flex-col rounded-[20px] border border-[#C9A227]/30 bg-gradient-to-b from-[#0C2A5C] via-[#081F47] to-[#051538] p-3.5 text-white shadow-[0_18px_40px_rgba(6,27,71,0.25)] sm:p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-1.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#E5C158]">
                      Join at any stage
                      <Sparkles className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[11px] text-white/60 sm:text-xs">
                      Support starts from where you are
                    </span>
                  </div>
                  <div className="grid flex-1 grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {STUDENT_JOURNEY.stages.map((stage) => (
                      <a
                        key={stage.title}
                        href={stage.href}
                        className="group flex flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.045] px-2 py-4 text-center transition-colors duration-300 hover:border-[#E5C158]/60 hover:bg-white/[0.09]"
                      >
                        <Image
                          src={stage.art}
                          alt={stage.artAlt}
                          width={200}
                          height={190}
                          sizes="(min-width: 1024px) 130px, (min-width: 640px) 150px, 40vw"
                          className="h-[96px] w-auto object-contain transition-transform duration-300 group-hover:-translate-y-1 sm:h-[104px] lg:h-[112px]"
                        />
                        <span className="mt-2.5 text-[11px] font-semibold leading-[1.3] text-white group-hover:text-[#F6D57A] sm:text-xs">
                          {stage.title}
                        </span>
                      </a>
                    ))}
                  </div>
                </li>
              </ol>
              <p className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-[#8A6A12]">
                <ArrowDown className="h-4 w-4" />
                Choose the stage that fits you
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE FOUR STAGES */}
      <section className="bg-[#FAF8F2] py-16 sm:py-20" aria-labelledby="four-stages">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 max-w-2xl stu-reveal">
            <div className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9A7414]">
              The four stages in detail
            </div>
            <h2 id="four-stages" className="font-display text-3xl font-bold text-[#061b47] sm:text-4xl">
              The four stages
            </h2>
            <p className="mt-3 text-base text-[#5A5346] sm:text-lg">
              Pick a stage to see what you do, the process and what you leave with.
            </p>
          </div>
          <div className="stu-reveal" id="stage-1" />
          <div className="stu-reveal">
            <StageTabs />
          </div>
        </div>
      </section>

      {/* 6. CONNECT WITH A MENTOR */}
      <section className="bg-[#061b47] py-16 text-white sm:py-20" aria-labelledby="connect-mentor">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
            <div className="stu-reveal">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5C158]/50 bg-[#E5C158]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E5C158]">
                <GoldIcon name="mentor" className="h-4 w-4 text-[#E5C158]" />
                Connect with a mentor
              </div>
              <h2 id="connect-mentor" className="font-display text-3xl font-bold leading-tight sm:text-4xl">
                {MENTOR.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/85">{MENTOR.bio}</p>

              <div className="mt-7 rounded-2xl border border-[#E5C158]/35 bg-white/5 p-5 sm:p-6">
                <div className="flex items-center gap-4">
                  <Image
                    src="/images/founder/suganya-gladies.webp"
                    alt="Suganya Gladies, Founder and CEO of GNOSIS Global"
                    width={403}
                    height={503}
                    className="h-16 w-16 shrink-0 rounded-full border-2 border-[#E5C158]/60 bg-[#FBF6E6] object-cover"
                  />
                  <div>
                    <div className="font-display text-xl font-bold text-white">{MENTOR.name}</div>
                    <div className="text-sm text-[#E5C158]">{MENTOR.role}</div>
                    <div className="mt-1 text-xs text-white/65">
                      13+ years in education, incubation and innovation
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E5C158]">
                  What you can ask your mentor
                </h3>
                <ul className="space-y-2.5">
                  {MENTOR.questions.map((q) => (
                    <li key={q} className="flex items-start gap-3 text-sm text-white/90 sm:text-[15px]">
                      <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C158]" />
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="stu-reveal">
              <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 sm:p-8">
                <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E5C158]">
                  The process
                </h3>
                <ol className="space-y-4">
                  {MENTOR.process.map((step, i) => (
                    <li key={step.title} className="flex items-center gap-4">
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#E5C158]/30 bg-white/5 text-[#E5C158]">
                        <GoldIcon name={step.icon as GoldIconName} className="h-9 w-9" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-2">
                          <span className="text-[11px] font-bold tracking-[0.2em] text-[#E5C158]">
                            0{i + 1}
                          </span>
                          <span className="font-display text-lg font-bold leading-snug text-white">
                            {step.title}
                          </span>
                        </div>
                        <p className="text-sm text-white/75">{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <Link
                  href={STUDENT_FORM_URL}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl gold-gradient-bg px-6 py-3.5 text-base font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.3)] transition-opacity hover:opacity-95 sm:w-auto"
                >
                  Register now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <p className="mt-3 text-xs leading-relaxed text-white/65">{MENTOR.formNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. HOW WE WORK WITH YOUR COLLEGE */}
      <section className="bg-white py-16 sm:py-20" aria-labelledby="college-work">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl stu-reveal">
            <div className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9A7414]">
              For colleges
            </div>
            <h2 id="college-work" className="font-display text-3xl font-bold text-[#061b47] sm:text-4xl">
              How we work with your college
            </h2>
            <p className="mt-3 text-base text-[#5A5346] sm:text-lg">
              You have one point of contact from the first meeting to the final report.
            </p>
          </div>

          <ol className="stu-reveal mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {COLLEGE_STEPS.map((step, i) => (
              <li
                key={step.title}
                className="group rounded-2xl border-2 border-[#E8DFC5] bg-[#FAF8F2] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A227]"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#C9A227]/40 bg-white text-[#C9A227]">
                    <GoldIcon name={step.icon as GoldIconName} className="h-9 w-9" />
                  </span>
                  <span className="font-display text-2xl font-bold text-[#C9A227]/60">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold leading-snug text-[#061b47]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5A5346]">{step.detail}</p>
              </li>
            ))}
          </ol>

          <div className="stu-reveal">
            <h3 className="mb-5 font-display text-2xl font-bold text-[#061b47] sm:text-3xl">
              What your college gains
            </h3>
            <div className="grid gap-5 sm:grid-cols-2">
              {COLLEGE_GAINS.map((g) => (
                <div
                  key={g.title}
                  className="flex gap-4 rounded-2xl border-2 border-[#EFE6CF] bg-white p-5"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#FBF6E6] text-[#C9A227]">
                    <GoldIcon name={g.icon as GoldIconName} className="h-9 w-9" />
                  </span>
                  <div>
                    <h4 className="font-display text-lg font-bold leading-snug text-[#061b47]">
                      {g.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#5A5346]">{g.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. EXPERIENCE BEHIND THE WORK */}
      <section className="bg-[#FBF6E6] py-16 sm:py-20" aria-labelledby="experience">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center stu-reveal">
            <div className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9A7414]">
              Experience behind the work
            </div>
            <h2 id="experience" className="font-display text-3xl font-bold text-[#061b47] sm:text-4xl">
              Guided by 13+ years of building student innovation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5A5346] sm:text-lg">
              Our founder, Suganya Gladies, has spent more than 13 years in education,
              incubation and innovation. Suganya has mentored more than 15,000 college
              students across India, served four times on the national jury of the Smart
              India Hackathon, and helped raise ₹1.2 crore for 24 student startup ideas
              through the EDII-TN Innovation Voucher Programme.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STUDENT_STATS.map((stat, i) => (
              <div
                key={stat.label}
                style={{ ["--stu-delay" as string]: `${i * 90}ms` }}
                className="stu-reveal relative overflow-hidden rounded-2xl border-2 border-[#EFE6CF] bg-white p-6 text-center shadow-[0_10px_24px_rgba(154,116,20,0.1)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 gold-gradient-bg"
                />
                <div className="font-display text-4xl font-bold text-[#0F3D82] sm:text-[42px]">
                  <CountUp value={stat.value} suffix={stat.suffix} duration={1600} />
                </div>
                <div className="mt-2 text-sm leading-snug text-[#5A5346]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. COMMON QUESTIONS */}
      <section className="bg-white py-16 sm:py-20" aria-labelledby="student-faq">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center stu-reveal">
            <div className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9A7414]">
              FAQ
            </div>
            <h2 id="student-faq" className="font-display text-3xl font-bold text-[#061b47] sm:text-4xl">
              Common questions
            </h2>
          </div>

          <div className="stu-reveal divide-y divide-[#E8DFC5] rounded-2xl border-2 border-[#E8DFC5] bg-[#FAF8F2]">
            {STUDENT_FAQ.map((item) => (
              <details key={item.q} className="group px-5 py-1 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start gap-3 font-display text-base font-bold text-[#061b47] sm:text-lg">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C9A227]/50 bg-white text-[#C9A227]">
                      <GoldIcon name="chat" className="h-4 w-4" />
                    </span>
                    {item.q}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C9A227]/60 bg-white text-[#9A7414] transition-transform duration-300 group-open:rotate-180">
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </summary>
                <p className="pb-4 pl-10 text-sm leading-relaxed text-[#5A5346] sm:text-[15px]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section className="relative overflow-hidden bg-[#061b47] py-16 text-white sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-[-30%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(229,193,88,0.22),rgba(229,193,88,0)_70%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="stu-reveal">
              <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E5C158]">
                Start the conversation
              </div>
              <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-[44px]">
                Let us plan the first step for your students
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                Tell us your college, your departments and when you would like to
                begin. We reply within one working day.
              </p>
              <Link
                href={COLLEGE_CONTACT_URL}
                className="mt-7 inline-flex items-center gap-2 rounded-xl gold-gradient-bg px-7 py-3.5 text-base font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.3)] transition-opacity hover:opacity-95"
              >
                Talk to us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <ul className="stu-reveal space-y-3">
              <li>
                <a
                  href={STUDENT_CONTACT.phoneHref}
                  className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-4 transition-colors hover:border-[#E5C158]/60 hover:bg-white/10"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5C158]/15 text-[#E5C158]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">
                      Phone and WhatsApp
                    </span>
                    <span className="block text-base font-semibold text-white">
                      {STUDENT_CONTACT.phone}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={STUDENT_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-4 transition-colors hover:border-[#E5C158]/60 hover:bg-white/10"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/20 text-[#7BEBA2]">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">
                      WhatsApp
                    </span>
                    <span className="block text-base font-semibold text-white">
                      Message us on WhatsApp
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDENT_CONTACT.email}`}
                  className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-4 transition-colors hover:border-[#E5C158]/60 hover:bg-white/10"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2F6BFF]/25 text-[#BFD4FF]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">
                      Email
                    </span>
                    <span className="block break-all text-base font-semibold text-white">
                      {STUDENT_CONTACT.email}
                    </span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5C158]/15 text-[#E5C158]">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">
                    Location
                  </span>
                  <span className="block text-base font-semibold text-white">
                    {STUDENT_CONTACT.location}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}