"use client";

import { useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface CountryCard {
  name: string;
  code: string;
  mapSrc: string;
  subtitle: string;
  flag: React.ReactNode;
}

const COUNTRIES: CountryCard[] = [
  {
    name: "South Korea",
    code: "KR",
    mapSrc: "/images/maps/gnosis-global-south-korea-map.jpg",
    subtitle: "University workshops, industry visits, cultural exchange & admissions",
    flag: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect width="48" height="48" fill="#ffffff" />
        <g transform="translate(24 24)">
          <path d="M-9,0 A9,9 0 0,1 9,0 Z" fill="#CD2E3A" />
          <path d="M-9,0 A9,9 0 0,0 9,0 Z" fill="#0047A0" />
          <circle cx="-4.5" cy="0" r="4.5" fill="#CD2E3A" />
          <circle cx="4.5" cy="0" r="4.5" fill="#0047A0" />
        </g>
        <g stroke="#111111" strokeWidth="1.6" strokeLinecap="round">
          <line x1="9" y1="12" x2="14" y2="8" />
          <line x1="10.5" y1="14" x2="15.5" y2="10" />
          <line x1="34" y1="8" x2="39" y2="12" />
          <line x1="32.5" y1="10" x2="37.5" y2="14" />
          <line x1="9" y1="36" x2="14" y2="40" />
          <line x1="34" y1="40" x2="39" y2="36" />
        </g>
      </svg>
    ),
  },
  {
    name: "Taiwan",
    code: "TW",
    mapSrc: "/images/maps/gnosis-global-taiwan-map.jpg",
    subtitle: "University partnerships & short-term student programmes",
    flag: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect width="48" height="48" fill="#FE0000" />
        <rect width="24" height="24" fill="#000095" />
        <circle cx="12" cy="12" r="5" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "Germany",
    code: "DE",
    mapSrc: "/images/maps/gnosis-global-germany-map.jpg",
    subtitle: "MBA immersion, German language training, faculty exchange & MoUs",
    flag: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect y="0" width="48" height="16" fill="#111111" />
        <rect y="16" width="48" height="16" fill="#DD0000" />
        <rect y="32" width="48" height="16" fill="#FFCE00" />
      </svg>
    ),
  },
  {
    name: "Thailand",
    code: "TH",
    mapSrc: "/images/maps/gnosis-global-thailand-map.jpg",
    subtitle: "Overseas internships & department-wise student programmes",
    flag: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect y="0" width="48" height="8" fill="#A51931" />
        <rect y="8" width="48" height="8" fill="#F4F5F8" />
        <rect y="16" width="48" height="16" fill="#2D2A4A" />
        <rect y="32" width="48" height="8" fill="#F4F5F8" />
        <rect y="40" width="48" height="8" fill="#A51931" />
      </svg>
    ),
  },
  {
    name: "Vietnam",
    code: "VN",
    mapSrc: "/images/maps/gnosis-global-vietnam-map.jpg",
    subtitle: "Overseas internships & industry-linked student programmes",
    flag: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect width="48" height="48" fill="#DA251D" />
        <polygon
          points="24,11 27.3,20.8 37.6,20.8 29.2,26.8 32.5,36.6 24,30.6 15.5,36.6 18.8,26.8 10.4,20.8 20.7,20.8"
          fill="#FFCD00"
        />
      </svg>
    ),
  },
  {
    name: "Singapore",
    code: "SG",
    mapSrc: "/images/maps/gnosis-global-singapore-map.jpg",
    subtitle: "Custom academic & innovation programmes scoped on request",
    flag: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect y="0" width="48" height="24" fill="#EF3340" />
        <rect y="24" width="48" height="24" fill="#FFFFFF" />
        <circle cx="15" cy="12" r="6" fill="#FFFFFF" />
        <circle cx="17.5" cy="12" r="5" fill="#EF3340" />
      </svg>
    ),
  },
  {
    name: "Malaysia",
    code: "MY",
    mapSrc: "/images/maps/gnosis-global-malaysia-map.jpg",
    subtitle: "Custom university collaborations & conferences scoped on request",
    flag: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect width="48" height="48" fill="#FFFFFF" />
        <rect y="0" width="48" height="6" fill="#CC0001" />
        <rect y="12" width="48" height="6" fill="#CC0001" />
        <rect y="24" width="48" height="6" fill="#CC0001" />
        <rect y="36" width="48" height="6" fill="#CC0001" />
        <rect width="24" height="24" fill="#010066" />
        <circle cx="12" cy="12" r="5.5" fill="#FFCC00" />
        <circle cx="14" cy="12" r="4.5" fill="#010066" />
      </svg>
    ),
  },
];

export default function GlobalMapCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const slideBy = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 20 : 320;
    if (dir === 1 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (dir === -1 && el.scrollLeft <= 8) {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    } else {
      el.scrollBy({ left: dir * step, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const id = setInterval(() => slideBy(1), 2500);
    return () => clearInterval(id);
  }, [slideBy]);

  return (
    <section
      className="relative overflow-hidden py-16 sm:py-20 bg-[#FDF3E3] border-y border-[#EFE0C4]"
      aria-label="Global Partnership Map"
    >
      {/* Subtle World Map & Meridian Watermark Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-40"
      >
        <svg
          viewBox="0 0 1200 560"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {/* Subtle latitude / longitude arcs */}
          <g stroke="#1D3566" strokeWidth="0.9" strokeDasharray="4 6" opacity="0.28">
            <ellipse cx="600" cy="280" rx="540" ry="230" />
            <ellipse cx="600" cy="280" rx="380" ry="230" />
            <ellipse cx="600" cy="280" rx="190" ry="230" />
            <line x1="60" y1="280" x2="1140" y2="280" />
            <line x1="120" y1="170" x2="1080" y2="170" />
            <line x1="120" y1="390" x2="1080" y2="390" />
          </g>

          {/* Stylized World Continents Silhouette with Dark Blue Outline */}
          <g fill="#EAD4B3" fillOpacity="0.65" stroke="#061b47" strokeWidth="1.5" strokeOpacity="0.45" strokeLinejoin="round">
            {/* North America */}
            <path d="M120,105 L210,82 L295,95 L325,140 L290,185 L255,210 L235,245 L195,235 L165,195 L130,155 Z" />
            {/* Greenland */}
            <path d="M335,55 L395,48 L415,82 L370,105 L340,85 Z" />
            {/* South America */}
            <path d="M250,275 L315,285 L350,335 L335,410 L295,475 L268,465 L258,395 L238,325 Z" />
            {/* Europe */}
            <path d="M510,95 L595,82 L645,105 L635,148 L585,165 L525,158 L498,132 Z" />
            {/* Africa */}
            <path d="M505,185 L595,180 L655,220 L668,285 L635,365 L588,425 L550,385 L535,305 L492,250 Z" />
            {/* Asia */}
            <path d="M645,92 L785,78 L935,98 L1015,138 L985,198 L915,235 L845,255 L765,245 L710,208 L655,172 Z" />
            {/* India */}
            <path d="M742,218 L788,218 L772,282 L750,282 Z" />
            {/* SE Asia / Maritime */}
            <path d="M845,258 L895,255 L920,295 L885,320 L852,295 Z" />
            {/* Australia */}
            <path d="M895,355 L995,348 L1035,392 L1005,442 L925,438 L888,398 Z" />
          </g>

          {/* Subtle Global Connection Arcs */}
          <g stroke="#C9A227" strokeWidth="1.4" strokeDasharray="5 5" opacity="0.55">
            <path d="M760,248 Q670,130 570,128" />
            <path d="M760,248 Q845,155 925,165" />
            <path d="M760,248 Q830,260 885,295" />
            <path d="M570,128 Q420,90 250,155" />
          </g>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Image
          src="/images/gnosis-global-partnership-map.png"
          alt="World map with GNOSIS Global partner countries: India, Germany, South Korea, Taiwan, Vietnam, Malaysia, Singapore and Thailand"
          width={1246}
          height={501}
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="mx-auto mb-8 h-auto w-full max-w-5xl"
        />

        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1A1D24]">
            Your Global Partnership Map Starts Here
          </h2>
          <Link
            href="/services/international#global-network"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9A7414] hover:text-[#061b47] transition-colors"
          >
            Explore Global Partnerships <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="relative max-w-6xl mx-auto sm:px-8">
          {/* Left Circular Arrow */}
          <button
            type="button"
            onClick={() => slideBy(-1)}
            aria-label="Previous country"
            className="hidden sm:flex absolute left-2 top-[44%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white border border-[#2C3E6B] text-[#2C3E6B] shadow-md items-center justify-center hover:bg-[#061b47] hover:text-white hover:border-[#061b47] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* Right Circular Arrow */}
          <button
            type="button"
            onClick={() => slideBy(1)}
            aria-label="Next country"
            className="hidden sm:flex absolute right-2 top-[44%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white border border-[#2C3E6B] text-[#2C3E6B] shadow-md items-center justify-center hover:bg-[#061b47] hover:text-white hover:border-[#061b47] transition-colors cursor-pointer"
          >
            <ArrowRight className="w-5 h-5" />
          </button>

          {/* Smooth Horizontal Sliding Track (peek + swipe on mobile, 3-up on desktop) */}
          <div
            ref={trackRef}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {COUNTRIES.map((country) => (
              <div
                key={country.code}
                className="snap-start shrink-0 w-[78%] sm:w-[47%] lg:w-[calc((100%-2.5rem)/3)] bg-white border border-[#D8DCE3] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                {/* Top Uniform Parchment Map Poster (3:4 exact match) */}
                <div className="relative aspect-[3/4] w-full bg-[#F5F0E6] overflow-hidden">
                  <Image
                    src={country.mapSrc}
                    alt={`${country.name} partner destination map`}
                    fill
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 47vw, 380px"
                    className="object-cover"
                  />
                </div>

                {/* Overlapping Circular Flag Badge */}
                <div className="relative flex flex-col items-center px-6 pb-6 pt-11 text-center flex-1">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full overflow-hidden border-2 border-[#061b47] shadow-md">
                    {country.flag}
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#1F2430] mb-5">
                    {country.name}
                  </h3>

                  <Link
                    href="/services/international#global-network"
                    className="w-full inline-flex items-center justify-center bg-[#6C7582] hover:bg-[#061b47] text-white text-sm font-semibold py-2.5 rounded-md transition-colors"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
