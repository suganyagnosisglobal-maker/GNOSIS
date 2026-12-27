"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { ChevronDown, Menu, X, Phone, Mail, ArrowRight, FileDown, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/data/gnosis";

const SERVICE_LINKS = [
  { href: "/services/students", label: "Student Services", desc: "Exchange, study abroad, internships & career guidance" },
  { href: "/services/schools", label: "Schools", desc: "K–12 Strategy, IDEA & Faculty Development" },
  { href: "/services/colleges", label: "Colleges and Universities", desc: "Advisory, IPR & Faculty Development" },
  { href: "/services/international", label: "Global Partnerships", desc: "7 Countries, MoUs & Immersions" },
];

const RESOURCE_LINKS = [
  { href: "/resources/blogs", label: "Blogs", desc: "Insights on education & innovation" },
  { href: "/resources/case-studies", label: "Case Studies", desc: "Institutional outcomes & impact stories" },
];

const ABOUT_LINKS = [
  { href: "/founder", label: "Founder", desc: "Suganya Gladies, Founder and CEO" },
  { href: "/about#leadership", label: "Leadership Behind GNOSIS", desc: "The team driving our strategy & partnerships" },
];

const TAGLINE = "STRATEGIC ADVISORY AND GLOBAL PARTNERSHIPS";

function useTypewriter(text: string) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      return;
    }
    let timer: ReturnType<typeof setTimeout>;
    let index = 0;
    let deleting = false;
    const tick = () => {
      if (deleting) {
        index -= 1;
        setCount(index);
        timer = setTimeout(tick, index === 0 ? 600 : 24);
        if (index === 0) deleting = false;
      } else {
        index += 1;
        setCount(index);
        if (index === text.length) {
          deleting = true;
          timer = setTimeout(tick, 3200);
        } else {
          timer = setTimeout(tick, 55);
        }
      }
    };
    timer = setTimeout(tick, 350);
    return () => clearTimeout(timer);
  }, [text]);

  return text.slice(0, count);
}

export default function Navbar() {
  const pathname = usePathname();
  const typedTagline = useTypewriter(TAGLINE);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const isAboutActive = isActive("/about") || isActive("/founder");

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Row 1: Top Contact Utility Bar (matching eduallianceworld.com) */}
      <div className="bg-[#061b47] text-white/95 text-xs border-b border-[#C9A227]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-5 min-w-0">
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 hover:text-[#E5C158] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#E5C158]" />
              <span>{SITE_CONFIG.phone}</span>
            </a>
            <span className="hidden sm:inline-block h-3.5 w-px bg-white/25" />
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#E5C158] transition-colors truncate"
            >
              <Mail className="w-3.5 h-3.5 text-[#E5C158] shrink-0" />
              <span className="truncate">{SITE_CONFIG.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-3.5 shrink-0">
            <a
              href={SITE_CONFIG.brochurePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1 hover:text-[#E5C158] transition-colors whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5 text-[#E5C158]" />
              <span>Company Brochure</span>
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1 hover:text-[#E5C158] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#E5C158]" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      {/* Row 2: Main White Navigation Bar */}
      <div
        className={`bg-white border-b border-[#E8DFC5] transition-shadow duration-300 ${
          scrolled ? "shadow-md" : "shadow-xs"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 group min-w-0">
          <Image
            src={SITE_CONFIG.logo}
            alt="GNOSIS Global"
            width={60}
            height={60}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-md object-contain shrink-0"
            priority
          />
          <div className="leading-tight min-w-0">
            <span className="font-display text-base sm:text-xl lg:text-[22px] font-bold tracking-wide text-[#9A7414] block whitespace-nowrap">
              GNOSIS GLOBAL
            </span>
            <span className="mt-0.5 block text-[7px] sm:text-[8px] lg:text-[7px] xl:text-[9px] font-semibold uppercase tracking-[0.08em] leading-[1.35] text-[#9A7414]">
              <span className="sr-only">Strategic Advisory and Global Partnerships</span>
              <span aria-hidden="true" className="relative block">
                <span className="invisible block">{TAGLINE}</span>
                <span className="absolute inset-y-0 left-0 block w-[calc(100%+2px)]">
                  {typedTagline}
                  <span className="typewriter-caret" />
                </span>
              </span>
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
              onClick={(e) => {
                // Hover opens the menu first; pointer clicks must keep it open instead of toggling it closed.
                if (e.detail === 0) setServicesOpen((v) => !v);
                else setServicesOpen(true);
              }}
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

          <div
            className="relative"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button
              type="button"
              onClick={(e) => {
                if (e.detail === 0) setResourcesOpen((v) => !v);
                else setResourcesOpen(true);
              }}
              className={`flex items-center gap-1 py-2 transition-colors whitespace-nowrap ${
                isActive("/resources")
                  ? "text-[#9A7414] font-semibold"
                  : "text-[#1E1B16] hover:text-[#9A7414]"
              }`}
            >
              Resources
              <ChevronDown className="w-4 h-4" />
            </button>

            {resourcesOpen && (
              <div className="absolute left-0 top-full w-64 bg-white border border-[#E8DFC5] rounded-xl shadow-lg p-2">
                {RESOURCE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setResourcesOpen(false)}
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

          <div
            className="relative"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <button
              type="button"
              onClick={(e) => {
                if (e.detail === 0) setAboutOpen((v) => !v);
                else setAboutOpen(true);
              }}
              className={`flex items-center gap-1 py-2 transition-colors whitespace-nowrap ${
                isAboutActive
                  ? "text-[#9A7414] font-semibold"
                  : "text-[#1E1B16] hover:text-[#9A7414]"
              }`}
            >
              About Us
              <ChevronDown className="w-4 h-4" />
            </button>

            {aboutOpen && (
              <div className="absolute left-0 top-full w-72 bg-white border border-[#E8DFC5] rounded-xl shadow-lg p-2">
                {ABOUT_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setAboutOpen(false)}
                    className="block px-3.5 py-2.5 rounded-lg transition-colors hover:bg-[#FAF8F2] text-[#1E1B16]"
                  >
                    <div className="font-semibold text-base">{item.label}</div>
                    <div className="text-sm text-[#5A5346]">{item.desc}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>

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
            className="inline-flex items-center gap-2 gold-gradient-bg text-white text-sm font-semibold px-6 py-3 rounded-md shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile / Tablet menu button */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden shrink-0 p-2 rounded-lg border border-[#C9A227]/60 bg-white text-[#1E1B16] hover:bg-[#FBF6E6] transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        </div>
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

          <div className="border-y border-[#F2EBD9] py-1">
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              aria-expanded={servicesOpen}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-base font-semibold text-[#1E1B16] hover:bg-[#FAF8F2] transition-colors"
            >
              <span>Our Services</span>
              <ChevronDown
                className={`w-4 h-4 text-[#9A7414] transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {servicesOpen && (
              <div className="mt-1 pl-3 space-y-1 pb-2">
                {SERVICE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setServicesOpen(false);
                      setMobileOpen(false);
                    }}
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
            )}
          </div>

          <div className="border-b border-[#F2EBD9] pb-1">
            <button
              type="button"
              onClick={() => setResourcesOpen((v) => !v)}
              aria-expanded={resourcesOpen}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-base font-semibold text-[#1E1B16] hover:bg-[#FAF8F2] transition-colors"
            >
              <span>Resources</span>
              <ChevronDown
                className={`w-4 h-4 text-[#9A7414] transition-transform duration-200 ${
                  resourcesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {resourcesOpen && (
              <div className="mt-1 pl-3 space-y-1 pb-2">
                {RESOURCE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setResourcesOpen(false);
                      setMobileOpen(false);
                    }}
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
            )}
          </div>

          <div className="border-b border-[#F2EBD9] pb-1">
            <button
              type="button"
              onClick={() => setAboutOpen((v) => !v)}
              aria-expanded={aboutOpen}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-base font-semibold text-[#1E1B16] hover:bg-[#FAF8F2] transition-colors"
            >
              <span>About Us</span>
              <ChevronDown
                className={`w-4 h-4 text-[#9A7414] transition-transform duration-200 ${
                  aboutOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {aboutOpen && (
              <div className="mt-1 pl-3 space-y-1 pb-2">
                {ABOUT_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setAboutOpen(false);
                      setMobileOpen(false);
                    }}
                    className="block px-3.5 py-2 rounded-lg transition-colors text-[#1E1B16] hover:bg-[#FAF8F2]"
                  >
                    <div className="text-[15px] font-semibold">{item.label}</div>
                    <div className="text-xs text-[#5A5346]">{item.desc}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>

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
