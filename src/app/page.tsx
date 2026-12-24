import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Award,
} from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import GlobalMapCarousel from "@/components/GlobalMapCarousel";
import {
  SITE_CONFIG,
  PILLARS,
  ENGAGEMENT_STEPS,
  DIFFERENTIATORS,
  ECOSYSTEM_BODIES,
  PARTNER_SCHOOLS,
  PARTNER_COLLEGES,
} from "@/data/gnosis";

export default function HomePage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      {/* 1. Hero Image Slider (Reference Layout) */}
      <HeroSlider />

      {/* 2. About GNOSIS Global (Reference 3-Photo Collage + Checklist Layout) */}
      <section className="pt-12 pb-4 sm:pt-16 sm:pb-6 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-4">
            {/* Left: Asymmetric 3-Photo Collage (matching eduallianceworld.com) */}
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-2 gap-4 sm:gap-5 items-center">
                {/* Left tall photo */}
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md border-2 border-[#E8DFC5]">
                  <Image
                    src="/images/hero/gnosis-global-building-stronger-institutions.jpg"
                    alt="GNOSIS Global institutional strategy and leadership advisory"
                    fill
                    sizes="(max-width: 1024px) 50vw, 300px"
                    className="object-cover object-[72%_center]"
                  />
                </div>

                {/* Right stacked 2 photos */}
                <div className="flex flex-col gap-4 sm:gap-5">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md border-2 border-[#E8DFC5]">
                    <Image
                      src="/images/hero/gnosis-global-connect-campus-world.jpg"
                      alt="International university partnerships and academic exchanges"
                      fill
                      sizes="(max-width: 1024px) 50vw, 300px"
                      className="object-cover object-[75%_center]"
                    />
                  </div>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md border-2 border-[#E8DFC5]">
                    <Image
                      src="/images/hero/gnosis-global-research-meets-innovation.jpg"
                      alt="R&D, innovation ecosystems and institutional incubation"
                      fill
                      sizes="(max-width: 1024px) 50vw, 300px"
                      className="object-cover object-[78%_center]"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Experience Badge */}
              <div className="absolute -bottom-5 left-4 sm:left-6 bg-[#061b47] border-2 border-[#C9A227] text-white rounded-2xl px-5 py-3 shadow-xl">
                <div className="font-display text-2xl font-bold text-[#E5C158] leading-none">
                  13+ Years
                </div>
                <div className="text-[11px] text-white/90 mt-1">
                  Education, Incubation &amp; Innovation
                </div>
              </div>
            </div>

            {/* Right: Copy + Checklist + CTA */}
            <div className="lg:col-span-6 pt-4 lg:pt-0">
              <div className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#9A7414] bg-[#FBF6E6] border border-[#DFD1A7] px-3.5 py-1.5 rounded-full mb-4">
                About GNOSIS Global
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1E1B16] leading-[1.15]">
                Your Trusted Partner for{" "}
                <span className="gold-gradient-text">Institutional Strategy</span>{" "}
                &amp; Global Alliances
              </h2>
              <p className="mt-5 text-base text-[#5A5346] leading-relaxed">
                Gnosis Global is a Coimbatore-based advisory firm working with
                colleges, universities, and schools across India and abroad. Built
                on more than a decade of hands-on work inside institutions,
                incubators, and innovation programmes, we advise leadership on
                strategy and connect campuses with international universities,
                programmes, and industry from first conversation to signed MoU
                and delivered programme.
              </p>

              {/* Reference-style Checklist */}
              <ul className="mt-6 space-y-3">
                {[
                  {
                    lead: "Ready International Network:",
                    text: "157+ universities and industry partners across 7 countries.",
                  },
                  {
                    lead: "Insider Understanding:",
                    text: "Designed around academic calendars, approvals, and accreditation.",
                  },
                  {
                    lead: "Single Point of Contact:",
                    text: "One team manages discovery, proposal, partner tie-up, and delivery.",
                  },
                  {
                    lead: "Department-Wise Design:",
                    text: "Built for Engineering, Management, Health Sciences, Nursing, and Arts & Science.",
                  },
                ].map((item) => (
                  <li key={item.lead} className="flex items-start gap-3 text-sm sm:text-base text-[#1E1B16]">
                    <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-[#FBF6E6] border border-[#C9A227] flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-[#9A7414]" />
                    </span>
                    <span>
                      <strong className="text-[#061b47]">{item.lead}</strong>{" "}
                      <span className="text-[#5A5346]">{item.text}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/founder"
                  className="inline-flex items-center gap-2 gold-gradient-bg text-white text-sm sm:text-base font-semibold px-6 py-3 rounded-lg shadow-sm hover:opacity-95 transition-opacity"
                >
                  Discover About Us <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={SITE_CONFIG.profilePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white border-2 border-[#C9A227] text-[#7C5B0C] text-sm sm:text-base font-semibold px-5 py-2.5 rounded-lg hover:bg-[#FBF6E6] transition-colors"
                >
                  Company Profile (PDF)
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2B. Services Built For Institutions (Exact 4x3 Reference Grid from PDF) */}
      <section className="pt-6 pb-14 sm:pt-8 sm:pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#061b47] text-center mb-8">
            Services Built For Institutions
          </h2>

          <div className="border border-[#DFE3EA] rounded-2xl overflow-hidden bg-white shadow-xs">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: "/images/services/icons/institutional-strategy.png",
                  title: "Institutional Strategy & Planning",
                  href: "/services/colleges",
                },
                {
                  icon: "/images/services/icons/innovation-incubation.png",
                  title: "Innovation & Incubation",
                  href: "/services/colleges",
                },
                {
                  icon: "/images/services/icons/rnd-ipr-cells.png",
                  title: "R&D & IPR Cells",
                  href: "/services/colleges",
                },
                {
                  icon: "/images/services/icons/funding-pathways.png",
                  title: "Funding Pathways & Grants",
                  href: "/services/colleges",
                },
                {
                  icon: "/images/services/icons/faculty-development.png",
                  title: "Faculty Development Programmes",
                  href: "/services/colleges#fdp",
                },
                {
                  icon: "/images/services/icons/career-guidance.png",
                  title: "Career Guidance & Keynotes",
                  href: "/services/schools",
                },
                {
                  icon: "/images/services/icons/university-partnerships.png",
                  title: "University Partnerships & MoUs",
                  href: "/services/international",
                },
                {
                  icon: "/images/services/icons/student-faculty-exchange.svg",
                  title: "Student & Faculty Exchange",
                  href: "/services/international",
                },
                {
                  icon: "/images/services/icons/global-immersion.png",
                  title: "Global Immersion Programmes",
                  href: "/services/international",
                },
                {
                  icon: "/images/services/icons/overseas-internships.svg",
                  title: "Overseas Internships & Placements",
                  href: "/services/international",
                },
                {
                  icon: "/images/services/icons/study-abroad-language.svg",
                  title: "Study Abroad & Language Training",
                  href: "/services/international",
                },
                {
                  icon: "/images/services/icons/international-conferences.svg",
                  title: "International Conferences",
                  href: "/services/international",
                },
              ].map((service) => (
                <Link
                  key={service.title}
                  href={service.href}
                  className="group flex flex-col items-center justify-center text-center px-5 py-8 sm:py-10 border-r border-b border-[#DFE3EA] hover:bg-[#E6EFFC] hover:ring-2 hover:ring-inset hover:ring-[#061b47]/60 active:bg-[#D2E2FA] active:ring-2 active:ring-inset active:ring-[#061b47] focus-visible:outline-none focus-visible:bg-[#E6EFFC] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#061b47] transition-all"
                >
                  <Image
                    src={service.icon}
                    alt={service.title}
                    width={96}
                    height={96}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-contain mix-blend-multiply mb-3.5 group-hover:scale-105 group-active:scale-95 transition-transform"
                  />
                  <span className="text-sm sm:text-[15px] font-semibold text-[#1E2433] group-hover:text-[#061b47] group-active:text-[#061b47] leading-snug max-w-[210px] transition-colors">
                    {service.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-9 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 gold-gradient-bg text-white text-sm sm:text-base font-semibold px-7 py-3 rounded-md shadow-sm hover:opacity-95 transition-opacity"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2C. Global Partnership Map Carousel (Reference Template, 7 PDF Countries) */}
      <GlobalMapCarousel />

      {/* Mission / Vision / Focus */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              {
                label: "Mission",
                image: "/images/about/gnosis-global-mission.png",
                text: "To give every institution we work with a clear strategy and the international partnerships to deliver it.",
              },
              {
                label: "Vision",
                image: "/images/about/gnosis-global-vision.png",
                text: "Institutions that are globally connected, innovation-led, and recognised for the outcomes of their students and faculty.",
              },
              {
                label: "Focus",
                image: "/images/about/gnosis-global-focus.png",
                text: "Two pillars only — Strategic Advisory and International Partnerships — so every engagement stays focused and measurable.",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white border-2 border-[#C9A227] rounded-2xl p-6 text-center shadow-xs"
              >
                <div className="mb-4 flex items-center justify-center">
                  <Image
                    src={item.image}
                    alt={item.label}
                    width={320}
                    height={210}
                    className="w-full max-w-[260px] h-auto object-contain mix-blend-multiply"
                  />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
                  {item.label}
                </div>
                <p className="text-sm text-[#1E1B16] leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* Two Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-white border-2 border-[#C9A227] rounded-2xl p-7 sm:p-8 transition-colors shadow-xs"
              >
                <div className="mb-6 flex items-center justify-center">
                  <Image
                    src={
                      pillar.id === "advisory"
                        ? "/images/services/gnosis-global-strategic-advisory.png"
                        : "/images/services/gnosis-global-international-partnerships.png"
                    }
                    alt={pillar.title}
                    width={460}
                    height={300}
                    className="w-full max-w-[380px] h-auto object-contain mix-blend-multiply"
                  />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414]">
                  {pillar.subtitle}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B16] mt-1 mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#5A5346] mb-6 leading-relaxed">
                  {pillar.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {pillar.items.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-sm text-[#1E1B16]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C9A227] mt-0.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Three Pathways to Institutional Excellence */}
      <section className="py-16 sm:py-20 bg-white border-y border-[#E8DFC5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="mb-6 flex justify-center">
              <Image
                src="/images/services/gnosis-global-institutional-services.png"
                alt="Our Services"
                width={640}
                height={420}
                className="w-80 sm:w-[460px] md:w-[560px] h-auto object-contain mix-blend-multiply"
              />
            </div>
            <div className="text-base sm:text-lg font-bold uppercase tracking-[0.2em] text-[#9A7414] mb-3">
              Our Services
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1E1B16]">
              Three Pathways to Institutional Excellence
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#5A5346] leading-relaxed">
              Every engagement is tailored to your academic calendar, leadership
              goals, and accreditation benchmarks, delivered with a single point
              of contact from strategy to outcome report.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                key: "schools",
                title: "Schools & K–12 Innovation",
                desc: "Build a future-ready school with structured innovation labs (IDEA & INSPIRE), curriculum strategy, and career clarity for Classes 8–12, impacting 17,158 students across 20+ campuses.",
                href: "/services/schools",
              },
              {
                key: "colleges",
                title: "Colleges & Faculty Development",
                desc: "Strengthen R&D, incubation, and IPR cells while upskilling educators through flagship 1–5 day FDPs, with 25 FDPs delivered and 40+ NIT & college trainers equipped.",
                href: "/services/colleges",
              },
              {
                key: "international",
                title: "International Partnerships",
                desc: "Connect campuses globally across 7 countries and 157+ partners, from MoUs and TNE to 7-day immersions, exchanges, overseas internships, and German language.",
                href: "/services/international",
              },
            ].map((card) => (
              <Link
                key={card.key}
                href={card.href}
                className="group bg-white border-2 border-[#C9A227] rounded-2xl p-8 flex flex-col justify-between min-h-[260px] shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                <div>
                  <h3 className="font-display text-2xl sm:text-[28px] font-bold text-[#1E1B16] leading-snug mb-4 group-hover:text-[#7C5B0C] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-base text-[#5A5346] leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-8 inline-flex items-center text-base font-bold text-[#1E1B16] group-hover:text-[#9A7414] transition-colors">
                  <span className="border-b-2 border-[#C9A227] pb-0.5">
                    Know More
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 bg-white border-2 border-[#C9A227] rounded-lg px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
            <span className="font-bold text-[#7C5B0C] uppercase tracking-wider text-xs sm:text-sm">
              Department-Wise Design Across
            </span>
            <div className="flex flex-wrap justify-center gap-2.5">
              {["Engineering", "Management (MBA)", "Health Sciences", "Nursing", "Arts & Science"].map(
                (dept) => (
                  <span
                    key={dept}
                    className="px-4 py-2 rounded-md bg-white border-2 border-[#C9A227] text-[#1E1B16] text-xs sm:text-sm font-semibold"
                  >
                    {dept}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Ecosystem & Hosted Campuses */}
      <section className="py-14 bg-white border-y border-[#E8DFC5] overflow-hidden">
        {/* Seamless Marquee matching inspiration */}
        <div
          className="mb-14"
          style={{ fontFamily: "var(--font-marquee), system-ui, sans-serif" }}
        >
          <div className="text-center text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#7C5B0C]/80 mb-8 px-4">
            Working Within India&apos;s Innovation Ecosystem
          </div>

          <div className="marquee-viewport marquee-fade relative w-full overflow-hidden">
            <div className="marquee-track items-center">
              {[...ECOSYSTEM_BODIES, ...ECOSYSTEM_BODIES].map((b, idx) => (
                <div key={`${b.name}-${idx}`} className="flex items-center shrink-0">
                  <div className="text-center px-8 sm:px-12 select-none group">
                    <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1B16]/80 group-hover:text-[#9A7414] transition-colors whitespace-nowrap">
                      {b.name}
                    </div>
                    <div className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A5346]/75 whitespace-nowrap">
                      {b.full}
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#C9A227] shrink-0"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Luxury Gold Boxy Marquee Section for Schools */}
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12"
          style={{ fontFamily: "var(--font-marquee), system-ui, sans-serif" }}
        >
          <div className="bg-white py-4 overflow-hidden">
            <div className="flex flex-col items-center text-center mb-8">
              <Image
                src="/images/services/gnosis-global-schools-k12-innovation.png"
                alt="Schools"
                width={600}
                height={420}
                className="w-80 sm:w-[440px] md:w-[540px] h-auto object-contain mix-blend-multiply mb-4"
              />
              <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#7C5B0C]">
                Schools That Hosted Our Programmes
              </div>
              <p className="text-xs sm:text-sm text-[#5A5346] mt-1.5 max-w-xl">
                17+ partner schools reached through K–12 innovation, IDEA labs &amp; career programmes
              </p>
            </div>

            <div className="marquee-viewport marquee-fade relative w-full overflow-hidden py-1">
              <div className="marquee-track-slow items-stretch gap-4">
                {[...PARTNER_SCHOOLS, ...PARTNER_SCHOOLS].map((school, idx) => (
                  <Link
                    key={`${school}-${idx}`}
                    href="/services/schools"
                    className="group shrink-0 w-64 sm:w-72 bg-[#FAF8F2] border border-[#DFD1A7] hover:border-[#C9A227] hover:bg-[#FBF6E6] rounded-xl p-5 shadow-2xs transition-all flex flex-col justify-between select-none"
                  >
                    <div className="mb-3">
                      <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-1">
                        Partner School
                      </div>
                      <div className="text-base font-bold text-[#1E1B16] leading-snug group-hover:text-[#7C5B0C] transition-colors">
                        {school}
                      </div>
                    </div>
                    <div className="pt-2.5 border-t border-[#E8DFC5] flex items-center justify-between text-xs font-semibold text-[#7C5B0C]">
                      <span>K–12 Programmes</span>
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Know More <ArrowRight className="w-3.5 h-3.5 text-[#C9A227]" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Luxury Gold Boxy Marquee Section for Colleges */}
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14"
          style={{ fontFamily: "var(--font-marquee), system-ui, sans-serif" }}
        >
          <div className="bg-white py-4 overflow-hidden">
            <div className="flex flex-col items-center text-center mb-8">
              <Image
                src="/images/services/gnosis-global-colleges-faculty-development.png"
                alt="Colleges & Universities"
                width={600}
                height={420}
                className="w-80 sm:w-[440px] md:w-[540px] h-auto object-contain mix-blend-multiply mb-4"
              />
              <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#7C5B0C]">
                Colleges &amp; Universities Engaged
              </div>
              <p className="text-xs sm:text-sm text-[#5A5346] mt-1.5 max-w-xl">
                19+ partner colleges &amp; groups engaged through FDPs, incubation, IPR cells &amp; global programmes
              </p>
            </div>

            <div className="marquee-viewport marquee-fade relative w-full overflow-hidden py-1">
              <div className="marquee-track-slow items-stretch gap-4">
                {[...PARTNER_COLLEGES, ...PARTNER_COLLEGES].map((college, idx) => (
                  <Link
                    key={`${college}-${idx}`}
                    href="/services/colleges"
                    className="group shrink-0 w-64 sm:w-72 bg-[#FAF8F2] border border-[#DFD1A7] hover:border-[#C9A227] hover:bg-[#FBF6E6] rounded-xl p-5 shadow-2xs transition-all flex flex-col justify-between select-none"
                  >
                    <div className="mb-3">
                      <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-1">
                        Partner Institution
                      </div>
                      <div className="text-base font-bold text-[#1E1B16] leading-snug group-hover:text-[#7C5B0C] transition-colors">
                        {college}
                      </div>
                    </div>
                    <div className="pt-2.5 border-t border-[#E8DFC5] flex items-center justify-between text-xs font-semibold text-[#7C5B0C]">
                      <span>Advisory &amp; FDPs</span>
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Know More <ArrowRight className="w-3.5 h-3.5 text-[#C9A227]" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. How We Work (5 Steps) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-2">
              How We Work
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1B16]">
              One Point of Contact From Start to Finish
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {ENGAGEMENT_STEPS.map((s) => (
              <div
                key={s.step}
                className="bg-[#FAF8F2] border border-[#E8DFC5] rounded-2xl p-5"
              >
                <div className="font-display text-2xl font-bold text-[#C9A227] mb-2">
                  {s.step}
                </div>
                <h3 className="font-bold text-sm text-[#1E1B16] mb-1.5">
                  {s.title}
                </h3>
                <p className="text-xs text-[#5A5346] leading-relaxed">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Partner + Founder Spotlight */}
      <section className="py-16 sm:py-20 bg-white border-y border-[#E8DFC5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414]">
              Why Partner With GNOSIS Global
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1B16]">
              Insider Understanding Meets Global Execution
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DIFFERENTIATORS.map((d) => (
                <div
                  key={d.title}
                  className="bg-white border border-[#E8DFC5] rounded-xl p-4"
                >
                  <div className="font-semibold text-sm text-[#7C5B0C] mb-1">
                    {d.title}
                  </div>
                  <p className="text-xs text-[#5A5346] leading-relaxed">
                    {d.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border-2 border-[#C9A227] rounded-2xl p-7 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#9A7414] mb-2">
              <Award className="w-4 h-4 text-[#C9A227]" />
              Meet The Founder
            </div>
            <h3 className="font-display text-2xl font-bold text-[#1E1B16]">
              {SITE_CONFIG.founder}
            </h3>
            <p className="text-xs font-medium text-[#7C5B0C] mb-4">
              {SITE_CONFIG.founderTitle} &bull; 13+ Years Experience
            </p>
            <blockquote className="text-sm italic text-[#5A5346] border-l-2 border-[#C9A227] pl-4 mb-5">
              &ldquo;I have already walked every road on this map. Let me save
              you the detours — the right person at the right time turns years
              into months.&rdquo;
            </blockquote>
            <div className="flex flex-wrap gap-2 mb-6 text-xs">
              <span className="px-2.5 py-1 rounded-full bg-[#FBF6E6] text-[#7C5B0C] font-medium">
                ISRO Chairman Recognised
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#FBF6E6] text-[#7C5B0C] font-medium">
                4× SIH National Jury
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#FBF6E6] text-[#7C5B0C] font-medium">
                DST &amp; TNSCST Leader
              </span>
            </div>
            <Link
              href="/founder"
              className="inline-flex items-center gap-2 gold-gradient-bg text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:opacity-95"
            >
              Read Founder&apos;s Story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FAF8F2] border-2 border-[#C9A227] rounded-3xl p-8 sm:p-12 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1B16] mb-3">
              Let&apos;s Build Your Global Partnerships
            </h2>
            <p className="text-sm sm:text-base text-[#5A5346] max-w-2xl mx-auto mb-7">
              Whether you represent an international university, a K–12 school,
              or a college planning an FDP or global immersion, we reply within
              one working day.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="gold-gradient-bg text-white font-semibold px-6 py-3 rounded-xl hover:opacity-95"
              >
                Start a Conversation
              </Link>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-[#C9A227] text-[#7C5B0C] font-semibold px-6 py-3 rounded-xl hover:bg-[#FBF6E6]"
              >
                WhatsApp {SITE_CONFIG.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
