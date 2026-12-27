import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Award,
} from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import GlobalMapCarousel from "@/components/GlobalMapCarousel";
import AboutThreeBackground from "@/components/AboutThreeBackground";
import WalkingStudents from "@/components/WalkingStudents";
import {
  SITE_CONFIG,
  ENGAGEMENT_STEPS,
  DIFFERENTIATORS,
  ECOSYSTEM_BODIES,
  PARTNER_SCHOOLS,
  PARTNER_COLLEGES,
} from "@/data/gnosis";

const DIFFERENTIATOR_ICONS = [
  // Ready network
  <svg key="network" aria-hidden="true" viewBox="0 0 64 64" fill="none" className="w-14 h-14 sm:w-16 sm:h-16">
    <defs>
      <linearGradient id="diff-network-globe" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop stopColor="#38BDF8" />
        <stop offset="1" stopColor="#2563EB" />
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="23" fill="url(#diff-network-globe)" />
    <path d="M20 23c4-4 8-4 11-1 2 2 6 2 6 5 0 3-3 4-5 4-2 0-4 2-5 4-2 2-5 1-6-1-2-3-4-7-1-11Z" fill="#34D399" />
    <path d="M34 39c2-2 5-2 7 0 2 1 3 4 1 6-2 2-5 2-7 0-2-1-2-4-1-6Z" fill="#34D399" />
    <path d="M32 9c-6 6-9 14-9 23s3 17 9 23M32 9c6 6 9 14 9 23s-3 17-9 23M9 32h46" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
    <path d="M15 14c10-4 23-4 35 2" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
    <path d="M20 52c8 4 19 4 28-2" stroke="#A855F7" strokeWidth="3" strokeLinecap="round" />
    <circle cx="15" cy="14" r="4" fill="#F59E0B" stroke="#fff" strokeWidth="1.5" />
    <circle cx="50" cy="16" r="4" fill="#F43F5E" stroke="#fff" strokeWidth="1.5" />
    <circle cx="48" cy="50" r="4" fill="#A855F7" stroke="#fff" strokeWidth="1.5" />
    <circle cx="20" cy="52" r="3.5" fill="#FBBF24" stroke="#fff" strokeWidth="1.5" />
  </svg>,
  // Insider understanding
  <svg key="insight" aria-hidden="true" viewBox="0 0 64 64" fill="none" className="w-14 h-14 sm:w-16 sm:h-16">
    <defs>
      <linearGradient id="diff-insight-bulb" x1="16" y1="10" x2="46" y2="45" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDE047" />
        <stop offset="1" stopColor="#F59E0B" />
      </linearGradient>
    </defs>
    <path d="M32 4v5M13 12l4 3M51 12l-4 3M6 30h5M53 30h5" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
    <path d="M15 9l3 3M49 9l-3 3" stroke="#F43F5E" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M32 11c-9 0-16 6.8-16 15.3 0 5.8 3.2 10.9 8 13.6v4.6c0 1.7 1.3 3 3 3h10c1.7 0 3-1.3 3-3v-4.6c4.8-2.7 8-7.8 8-13.6C48 17.8 41 11 32 11Z" fill="url(#diff-insight-bulb)" stroke="#B45309" strokeWidth="1.5" />
    <path d="M26 30l3-6 3 4 4-7" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="25" y="49" width="14" height="4" rx="2" fill="#6366F1" />
    <rect x="27" y="55" width="10" height="3" rx="1.5" fill="#4F46E5" />
  </svg>,
  // Single point of contact
  <svg key="contact" aria-hidden="true" viewBox="0 0 64 64" fill="none" className="w-14 h-14 sm:w-16 sm:h-16">
    <defs>
      <linearGradient id="diff-contact-band" x1="14" y1="9" x2="50" y2="38" gradientUnits="userSpaceOnUse">
        <stop stopColor="#8B5CF6" />
        <stop offset="1" stopColor="#6366F1" />
      </linearGradient>
    </defs>
    <path d="M14 32v-4c0-10.5 8-19 18-19s18 8.5 18 19v4" stroke="url(#diff-contact-band)" strokeWidth="5" strokeLinecap="round" />
    <rect x="7" y="28" width="12" height="18" rx="6" fill="#EC4899" />
    <rect x="10" y="32" width="5" height="10" rx="2.5" fill="#FDF2F8" />
    <rect x="45" y="28" width="12" height="18" rx="6" fill="#14B8A6" />
    <rect x="49" y="32" width="5" height="10" rx="2.5" fill="#F0FDFA" />
    <path d="M51 46c0 6-5 10-11 10h-5" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
    <circle cx="32" cy="56" r="4" fill="#EF4444" stroke="#fff" strokeWidth="1.5" />
  </svg>,
  // Department-wise design
  <svg key="departments" aria-hidden="true" viewBox="0 0 64 64" fill="none" className="w-14 h-14 sm:w-16 sm:h-16">
    <rect x="10" y="10" width="20" height="20" rx="5" fill="#3B82F6" />
    <rect x="34" y="10" width="20" height="20" rx="5" fill="#F59E0B" />
    <rect x="10" y="34" width="20" height="20" rx="5" fill="#10B981" />
    <rect x="34" y="34" width="20" height="20" rx="5" fill="#EC4899" />
    <circle cx="20" cy="17" r="3.5" fill="#fff" />
    <path d="M13.5 25c1-3 3.5-4.5 6.5-4.5s5.5 1.5 6.5 4.5" fill="#fff" />
    <path d="M44 15l2 4 4.5.7-3.3 3.2.8 4.6-4-2.2-4 2.2.8-4.6-3.3-3.2 4.5-.7L44 15Z" fill="#fff" />
    <path d="M16 44l3 3 6-6" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M44 41c0-2 1.5-3.5 3.5-3.5 1.2 0 2.2.6 2.5 1.5.3-.9 1.3-1.5 2.5-1.5 2 0 3.5 1.5 3.5 3.5 0 3.5-6 7-6 7s-6-3.5-6-7Z" fill="#fff" />
  </svg>,
  // Strategy and outcomes together
  <svg key="outcomes" aria-hidden="true" viewBox="0 0 64 64" fill="none" className="w-14 h-14 sm:w-16 sm:h-16">
    <circle cx="29" cy="35" r="23" fill="#2563EB" />
    <circle cx="29" cy="35" r="17" fill="#F8FAFC" />
    <circle cx="29" cy="35" r="11" fill="#F43F5E" />
    <circle cx="29" cy="35" r="5" fill="#FDE047" />
    <path d="M31 33L55 9" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
    <path d="M44 9h11v11" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
];

export default function HomePage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      {/* 1. Hero Image Slider (Reference Layout) */}
      <HeroSlider />

      {/* 2. About GNOSIS Global (Reference 3-Photo Collage + Checklist Layout) */}
      <section className="pt-12 pb-4 sm:pt-16 sm:pb-6 bg-white max-sm:overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-4">
            {/* Left: Asymmetric 3-Photo Collage with Three.js 3D Globe & Orbital Animation Behind */}
            <div className="lg:col-span-6 relative">
              <AboutThreeBackground />
              <div className="relative z-10 grid grid-cols-2 gap-4 sm:gap-5 items-center">
                {/* Left tall photo */}
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md border-2 border-[#E8DFC5]">
                  <Image
                    src="/images/about/gnosis-global-advisory-boardroom.jpg"
                    alt="GNOSIS Global institutional strategy and leadership advisory"
                    fill
                    sizes="(max-width: 1024px) 50vw, 300px"
                    className="object-cover"
                  />
                </div>

                {/* Right stacked 2 photos */}
                <div className="flex flex-col gap-4 sm:gap-5">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md border-2 border-[#E8DFC5]">
                    <Image
                      src="/images/about/gnosis-global-faculty-development-workshop.jpg"
                      alt="Faculty Development Programme workshop and academic collaboration"
                      fill
                      sizes="(max-width: 1024px) 50vw, 300px"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md border-2 border-[#E8DFC5]">
                    <Image
                      src="/images/about/gnosis-global-campus-innovation-lab.jpg"
                      alt="Campus innovation and incubation lab mentoring"
                      fill
                      sizes="(max-width: 1024px) 50vw, 300px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Experience Badge */}
              <div className="relative z-20 inline-block -mt-6 ml-4 sm:ml-6 bg-[#061b47] border-2 border-[#C9A227] text-white rounded-2xl px-5 py-3 shadow-xl">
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
              <div className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#7C5B0C] bg-[#F5E9D3] shadow-[inset_2px_2px_5px_rgba(255,255,255,0.95),inset_-2px_-2px_5px_rgba(176,144,92,0.38),0_4px_10px_rgba(154,116,20,0.16)] px-4 py-2 rounded-full mb-4">
                About GNOSIS Global
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1E1B16] leading-[1.15]">
                Your Trusted Partner for{" "}
                <span className="text-black">Institutional Strategy</span>{" "}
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
                    <span className="shrink-0 mt-0.5 w-8 h-8 rounded-xl bg-[#F5E9D3] shadow-[inset_2px_2px_5px_rgba(255,255,255,0.95),inset_-2px_-2px_5px_rgba(176,144,92,0.38),0_4px_10px_rgba(154,116,20,0.16)] flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-[#7C5B0C]" />
                    </span>
                    <span>
                      <strong className="text-[#061b47]">{item.lead}</strong>{" "}
                      <span className="text-[#5A5346]">{item.text}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/about"
                  className="clay-btn inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7414] focus-visible:ring-offset-2"
                >
                  Discover About Us <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={SITE_CONFIG.brochurePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clay-btn-light inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7414] focus-visible:ring-offset-2"
                >
                  Company Brochure (PDF)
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
                <div
                  key={service.title}
                  className="group flex flex-col items-center justify-center text-center px-5 py-8 sm:py-10 border-r border-b border-[#DFE3EA] hover:bg-[#E6EFFC] transition-colors duration-200 cursor-default"
                >
                  <Image
                    src={service.icon}
                    alt={service.title}
                    width={96}
                    height={96}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-contain mix-blend-multiply mb-3.5 group-hover:-translate-y-2 transition-transform duration-300"
                  />
                  <span className="text-sm sm:text-[15px] font-semibold text-[#1E2433] group-hover:text-[#061b47] leading-snug max-w-[210px] transition-colors">
                    {service.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-9 text-center">
            <Link
              href="/services/students"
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
              <div className="relative w-full max-w-2xl flex items-center justify-center py-6 px-4 rounded-3xl bg-gradient-to-b from-[#FAF8F2] via-[#FBF6E6]/70 to-white border border-[#E8DFC5] mb-3 overflow-hidden">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 220"
                  className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
                  fill="none"
                  stroke="#9A7414"
                  strokeWidth="1.5"
                >
                  <circle cx="80" cy="60" r="24" strokeDasharray="4 4" />
                  <path d="M510 45 l24 10 -24 10 -24-10 z" />
                  <path d="M495 58 v14 c0 5 30 5 30 0 v-14" />
                  <rect x="65" y="145" width="34" height="26" rx="3" />
                  <line x1="82" y1="145" x2="82" y2="171" />
                  <circle cx="520" cy="155" r="18" />
                </svg>
                <Image
                  src="/images/services/gnosis-global-schools-k12-innovation.png"
                  alt="Schools"
                  width={680}
                  height={460}
                  className="relative z-10 w-80 sm:w-[480px] md:w-[580px] h-auto object-contain mix-blend-multiply"
                />
              </div>
              <WalkingStudents variant="school" />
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
              <div className="relative w-full max-w-2xl flex items-center justify-center py-6 px-4 rounded-3xl bg-gradient-to-b from-[#FAF8F2] via-[#FBF6E6]/70 to-white border border-[#E8DFC5] mb-3 overflow-hidden">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 220"
                  className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
                  fill="none"
                  stroke="#061b47"
                  strokeWidth="1.5"
                >
                  <path d="M75 45 l26 10 -26 10 -26-10 z" />
                  <path d="M58 58 v14 c0 5 34 5 34 0 v-14" />
                  <circle cx="520" cy="65" r="24" />
                  <ellipse cx="520" cy="65" rx="10" ry="24" />
                  <line x1="496" y1="65" x2="544" y2="65" />
                  <rect x="65" y="145" width="36" height="28" rx="3" />
                  <line x1="83" y1="145" x2="83" y2="173" />
                  <circle cx="515" cy="160" r="18" strokeDasharray="4 4" />
                </svg>
                <Image
                  src="/images/services/gnosis-global-colleges-faculty-development.png"
                  alt="Colleges & Universities"
                  width={680}
                  height={460}
                  className="relative z-10 w-80 sm:w-[480px] md:w-[580px] h-auto object-contain mix-blend-multiply"
                />
              </div>
              <WalkingStudents variant="college" />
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

          <div className="flex flex-col md:flex-row items-stretch gap-3">
            {ENGAGEMENT_STEPS.map((s, idx) => {
              const stepIcons = [
                "/images/process/01-discovery-meeting.svg",
                "/images/process/02-tailored-proposal.svg",
                "/images/process/03-partner-connection.svg",
                "/images/process/04-delivery.svg",
                "/images/process/05-follow-through.svg",
              ];
              return (
                <div key={s.step} className="contents">
                  <div className="group flex-1 bg-white border-2 border-[#C9A227] rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-display text-2xl font-bold text-[#9A7414]">
                        {s.step}
                      </span>
                      <Image
                        src={stepIcons[idx] ?? stepIcons[0]}
                        alt={s.title}
                        width={52}
                        height={52}
                        className="w-12 h-12 object-contain group-hover:-translate-y-1 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="font-bold text-sm text-[#1E1B16] mb-1.5">
                      {s.title}
                    </h3>
                    <p className="text-xs text-[#5A5346] leading-relaxed">
                      {s.detail}
                    </p>
                  </div>

                  {idx < ENGAGEMENT_STEPS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-center shrink-0 py-1 md:py-0"
                    >
                      <ArrowRight className="w-5 h-5 text-[#C9A227] rotate-90 md:rotate-0" />
                    </div>
                  )}
                </div>
              );
            })}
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
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-4 gap-y-7 pt-4">
              {DIFFERENTIATORS.map((d, idx) => (
                <div
                  key={d.title}
                  className="flex flex-col items-center text-center gap-3 last:col-span-2 sm:last:col-span-1"
                >
                  {DIFFERENTIATOR_ICONS[idx]}
                  <div className="font-semibold text-sm text-[#7C5B0C] leading-snug max-w-[150px]">
                    {d.title}
                  </div>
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
            <div className="flex flex-wrap items-center justify-center gap-5">
              <Link
                href="/contact"
                className="clay-btn inline-flex items-center justify-center px-7 py-4 text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7414] focus-visible:ring-offset-2"
              >
                Start a Conversation
              </Link>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat with GNOSIS Global on WhatsApp at ${SITE_CONFIG.phone}`}
                title="Chat on WhatsApp"
                className="clay-whatsapp relative inline-flex items-center justify-center px-7 py-4 text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#128C4A] focus-visible:ring-offset-2"
              >
                {/* Invisible label matches the Start a Conversation button size. */}
                <span aria-hidden="true" className="invisible">Start a Conversation</span>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="absolute inset-0 m-auto w-7 h-7">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
