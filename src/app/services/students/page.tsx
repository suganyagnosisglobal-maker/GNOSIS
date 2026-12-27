import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Student Services — GNOSIS Global",
  description:
    "Student exchange, study abroad guidance, global immersions, overseas internships, foreign language training and career guidance.",
};

const STUDENT_SERVICES = [
  { title: "Student Exchange", icon: "/images/services/icons/intl/student-exchange.svg", desc: "Semester or short-term study at partner universities abroad." },
  { title: "Study Abroad Guidance", icon: "/images/services/icons/intl/study-abroad.svg", desc: "Course and university selection with admissions support." },
  { title: "Global Immersion Programmes", icon: "/images/services/icons/intl/immersion-programs.svg", desc: "7-day to 1-month university workshops, industry visits and cultural exchange." },
  { title: "Overseas Internships", icon: "/images/services/icons/intl/internships.svg", desc: "Internship and job pathways with industry abroad." },
  { title: "Foreign Language Training", icon: "/images/services/icons/study-abroad-language.svg", desc: "German and other language classes linked to study-abroad pathways." },
  { title: "Career Guidance & Keynotes", icon: "/images/services/icons/career-guidance.png", desc: "Career sessions, keynote talks and competition readiness." },
];

export default function StudentServicesPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      <section className="relative isolate flex min-h-[calc(100svh-6.25rem)] sm:min-h-[calc(100svh-6.75rem)] items-center overflow-hidden bg-[#061b47]">
        <Image
          src="/images/hero/gnosis-global-connect-campus-world.jpg"
          alt="Student holding a passport and laptop, ready to study abroad"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_35%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#041635]/90 via-[#041635]/55 to-[#041635]/10" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#E5C158] mb-2">
              Our Services &bull; Students
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold text-white leading-[1.1] drop-shadow-[0_2px_12px_rgba(4,22,59,0.55)]">
              Student Services
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/90 max-w-2xl">
              Exchange, study abroad, global immersions, overseas internships,
              language training and career guidance — planned department by
              department.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="clay-shadow border-2 border-[#0F3D82] rounded-2xl overflow-hidden bg-white max-w-5xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
              {STUDENT_SERVICES.map((s) => (
                <div
                  key={s.title}
                  className="group flex flex-col items-center justify-center text-center px-2 sm:px-3 py-6 sm:py-8 border-r border-b border-[#C7D6F2] hover:bg-[#E6EFFC] transition-colors duration-200"
                >
                  <div className="w-full max-w-[60px] sm:max-w-[72px] lg:max-w-[64px] xl:max-w-[76px] aspect-square mb-3 mx-auto flex items-center justify-center">
                    <Image
                      src={s.icon}
                      alt={s.title}
                      width={76}
                      height={76}
                      className="w-full h-full object-contain group-hover:-translate-y-2 transition-transform duration-300"
                    />
                  </div>
                  <span className="text-sm sm:text-[15px] font-semibold text-[#1E2433] group-hover:text-[#061b47] leading-snug max-w-[210px] transition-colors">
                    {s.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact?type=international"
              className="inline-flex items-center gap-2 gold-gradient-bg text-white text-sm sm:text-base font-semibold px-7 py-3 rounded-md shadow-sm hover:opacity-95 transition-opacity"
            >
              Plan a Student Programme <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}