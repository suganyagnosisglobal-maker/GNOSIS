import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, FileDown, ExternalLink, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/gnosis";

export default function Footer() {
  return (
    <footer className="bg-black border-t-2 border-white/40 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/images/brand/gnosis-global-logo-white.png"
                alt="GNOSIS Global"
                width={80}
                height={80}
                className="w-20 h-20 object-contain shrink-0"
              />
              <div>
                <div className="font-display text-xl font-bold text-white">
                  GNOSIS GLOBAL
                </div>
                <div className="text-xs text-white">
                  {SITE_CONFIG.tagline}
                </div>
              </div>
            </div>
            <p className="text-sm text-white leading-relaxed">
              Collaborating with schools, colleges, and universities to build R&amp;D,
              innovation capacity, faculty excellence, and international
              partnerships across 7 countries.
            </p>
            <a
              href={SITE_CONFIG.brochurePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-black border border-white/50 px-3.5 py-2 rounded-lg hover:border-white transition-colors"
            >
              <FileDown className="w-4 h-4 text-white" />
              Company Brochure (PDF)
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-base font-bold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white">
              <li>
                <Link href="/" className="inline-flex items-center gap-2 hover:text-white/80 transition-colors">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="inline-flex items-center gap-2 hover:text-white/80 transition-colors">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="inline-flex items-center gap-2 hover:text-white/80 transition-colors">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-flex items-center gap-2 hover:text-white/80 transition-colors">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                  Contact &amp; Discovery Call
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-base font-bold text-white mb-4">
              Service Tracks
            </h3>
            <ul className="space-y-2.5 text-sm text-white">
              <li>
                <Link href="/services/schools" className="hover:text-white/80 transition-colors">
                  Schools and FDP&apos;s
                </Link>
              </li>
              <li>
                <Link href="/services/colleges" className="hover:text-white/80 transition-colors">
                  Colleges and Universities
                </Link>
              </li>
              <li>
                <Link href="/services/colleges#fdp" className="hover:text-white/80 transition-colors">
                  Faculty Development Programs (FDPs)
                </Link>
              </li>
              <li>
                <Link href="/services/international" className="hover:text-white/80 transition-colors">
                  International Partnerships (7 Countries)
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-base font-bold text-white mb-4">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-white">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-white mt-0.5 shrink-0" />
                <a href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`} className="hover:text-white/80">
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-white mt-0.5 shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white/80 break-all">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-white mt-0.5 shrink-0" />
                <span>{SITE_CONFIG.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ExternalLink className="w-4 h-4 text-white mt-0.5 shrink-0" />
                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white/80"
                >
                  LinkedIn Profile
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/25 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/90">
          <p>&copy; 2026 GNOSIS Global. All rights reserved.</p>
          <p>On-campus across India &bull; Online worldwide &bull; International delegations</p>
        </div>
      </div>
    </footer>
  );
}
