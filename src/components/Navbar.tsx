"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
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

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#E8DFC5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3.5 group">
          <Image
            src={SITE_CONFIG.logo}
            alt="GNOSIS Global"
            width={60}
            height={60}
            className="rounded-md object-contain"
            priority
          />
          <div className="leading-tight">
            <span className="font-display text-2xl sm:text-[26px] font-bold tracking-wide text-[#9A7414] block">
              GNOSIS GLOBAL
            </span>
            <span className="text-xs sm:text-[13px] uppercase tracking-[0.14em] text-[#5A5346]">
              Strategic Advisory &bull; Global Alliances
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-9 text-base sm:text-[17px] font-semibold">
          <Link
            href="/"
            className={`transition-colors ${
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
              className={`flex items-center gap-1 py-2 transition-colors ${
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
            className={`transition-colors ${
              isActive("/founder")
                ? "text-[#9A7414] font-semibold"
                : "text-[#1E1B16] hover:text-[#9A7414]"
            }`}
          >
            Founder
          </Link>

          <Link
            href="/contact"
            className={`transition-colors ${
              isActive("/contact")
                ? "text-[#9A7414] font-semibold"
                : "text-[#1E1B16] hover:text-[#9A7414]"
            }`}
          >
            Contact
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/contact"
            className="gold-gradient-bg text-white text-base font-semibold px-6 py-3 rounded-lg shadow-sm hover:opacity-95 transition-opacity"
          >
            Partner With Us
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden p-2 rounded-lg border border-[#E8DFC5] text-[#1E1B16]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#E8DFC5] px-4 py-4 space-y-2">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg font-medium text-[#1E1B16] hover:bg-[#FAF8F2]"
          >
            Home
          </Link>
          <div className="pt-1 pb-1 border-y border-[#F2EBD9] space-y-1">
            <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#9A7414]">
              Our Services
            </div>
            {SERVICE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm text-[#1E1B16] hover:bg-[#FAF8F2]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="/founder"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg font-medium text-[#1E1B16] hover:bg-[#FAF8F2]"
          >
            Founder
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg font-medium text-[#1E1B16] hover:bg-[#FAF8F2]"
          >
            Contact
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="block text-center gold-gradient-bg text-white font-semibold py-2.5 rounded-lg mt-2"
          >
            Partner With Us
          </Link>
        </div>
      )}
    </header>
  );
}
