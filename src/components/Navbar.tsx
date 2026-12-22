"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/gnosis";

const SERVICE_LINKS = [
  { href: "/services/schools", label: "Schools and FDP's", desc: "K–12 Strategy, IDEA & Faculty Development" },
  { href: "/services/colleges", label: "Colleges & FDPs", desc: "Advisory, IPR & Faculty Development" },
  { href: "/services/international", label: "International", desc: "7 Countries, MoUs & Immersions" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`${isHome ? "fixed top-0 inset-x-0" : "sticky top-0"} z-50 transition-all duration-300 ${
        isTransparent
          ? "bg-transparent border-b border-transparent"
          : "bg-white/95 backdrop-blur-md border-b border-[#E8DFC5] shadow-xs"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 group min-w-0">
          <Image
            src={SITE_CONFIG.logo}
            alt="GNOSIS Global"
            width={44}
            height={44}
            className={`w-9 h-9 sm:w-11 sm:h-11 rounded-md object-contain shrink-0 transition-all ${
              isTransparent ? "mix-blend-multiply" : ""
            }`}
            priority
          />
          <div className="leading-tight min-w-0">
            <span className="font-display text-base sm:text-xl lg:text-[22px] font-bold tracking-wide text-[#9A7414] block whitespace-nowrap">
              GNOSIS GLOBAL
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7 text-[15px] font-semibold shrink-0">
          <Link
            href="/"
            className={`transition-colors whitespace-nowrap ${
              pathname === "/"
                ? "text-[#9A7414] font-semibold"
                : "text-[#1E1B16] hover:text-[#9A7414]"
            }`}
          >
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              className={`flex items-center gap-1 py-2 transition-colors whitespace-nowrap ${
                isActive("/services")
                  ? "text-[#9A7414] font-semibold"
                  : "text-[#1E1B16] hover:text-[#9A7414]"
              }`}
            >
              Our Services
              <ChevronDown className="w-4 h-4" />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full w-72 bg-white border border-[#E8DFC5] rounded-xl shadow-lg p-2">
                {SERVICE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setServicesOpen(false)}
                    className={`block px-3.5 py-2.5 rounded-lg transition-colors ${
                      pathname === item.href
                        ? "bg-[#FBF6E6] text-[#7C5B0C]"
                        : "hover:bg-[#FAF8F2] text-[#1E1B16]"
                    }`}
                  >
                    <div className="font-semibold text-base">{item.label}</div>
                    <div className="text-sm text-[#5A5346]">{item.desc}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/founder"
            className={`transition-colors whitespace-nowrap ${
              isActive("/founder")
                ? "text-[#9A7414] font-semibold"
                : "text-[#1E1B16] hover:text-[#9A7414]"
            }`}
          >
            Founder
          </Link>

          <Link
            href="/contact"
            className={`transition-colors whitespace-nowrap ${
              isActive("/contact")
                ? "text-[#9A7414] font-semibold"
                : "text-[#1E1B16] hover:text-[#9A7414]"
            }`}
          >
            Contact
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className="gold-gradient-bg text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            Partner With Us
          </Link>
        </div>

        {/* Mobile / Tablet menu button */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className={`lg:hidden shrink-0 p-2 rounded-lg border transition-colors ${
            isTransparent
              ? "border-[#C9A227]/70 bg-white/70 backdrop-blur-sm text-[#1E1B16]"
              : "border-[#C9A227]/60 bg-white text-[#1E1B16] hover:bg-[#FBF6E6]"
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E8DFC5] shadow-lg px-4 py-4 space-y-1.5 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className={`block px-3.5 py-2.5 rounded-lg text-base font-semibold transition-colors ${
              pathname === "/"
                ? "bg-[#FBF6E6] text-[#7C5B0C]"
                : "text-[#1E1B16] hover:bg-[#FAF8F2]"
            }`}
          >
            Home
          </Link>

          <div className="py-2 my-1 border-y border-[#F2EBD9] space-y-1">
            <div className="px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#9A7414]">
              Our Services
            </div>
            {SERVICE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2 rounded-lg transition-colors ${
                  pathname === item.href
                    ? "bg-[#FBF6E6] text-[#7C5B0C]"
                    : "text-[#1E1B16] hover:bg-[#FAF8F2]"
                }`}
              >
                <div className="text-[15px] font-semibold">{item.label}</div>
                <div className="text-xs text-[#5A5346]">{item.desc}</div>
              </Link>
            ))}
          </div>

          <Link
            href="/founder"
            onClick={() => setMobileOpen(false)}
            className={`block px-3.5 py-2.5 rounded-lg text-base font-semibold transition-colors ${
              isActive("/founder")
                ? "bg-[#FBF6E6] text-[#7C5B0C]"
                : "text-[#1E1B16] hover:bg-[#FAF8F2]"
            }`}
          >
            Founder
          </Link>

          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className={`block px-3.5 py-2.5 rounded-lg text-base font-semibold transition-colors ${
              isActive("/contact")
                ? "bg-[#FBF6E6] text-[#7C5B0C]"
                : "text-[#1E1B16] hover:bg-[#FAF8F2]"
            }`}
          >
            Contact
          </Link>

          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="block text-center gold-gradient-bg text-white text-base font-semibold py-3 rounded-lg mt-3 shadow-sm"
          >
            Partner With Us
          </Link>
        </div>
      )}
    </header>
  );
}
