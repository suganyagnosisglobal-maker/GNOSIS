"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  FileDown,
  Mail,
  MapPin,
  MessageSquare,
  PenLine,
  Phone,
  Plus,
  Sparkles,
  User,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/gnosis";

const ORG_TYPES = [
  { value: "international", label: "International University / Industry Partner" },
  { value: "college", label: "College / University (Leadership / Dean / IQAC / IIC)" },
  { value: "fdp", label: "Faculty Development Programme (FDP)" },
  { value: "school", label: "School (Management / Principal)" },
  { value: "government", label: "Government Body / Council / Incubator" },
  { value: "other", label: "Other Institutional Enquiry" },
];

const FAQS = [
  {
    q: "How early should we plan an international immersion or exchange?",
    a: "Ideally 8–12 weeks ahead for short-term immersions (7 days to 1 month), and one semester ahead for MoU-backed student or faculty exchanges.",
  },
  {
    q: "Can programmes be designed for a single department?",
    a: "Yes. Every programme is planned department by department — for Engineering, Management (MBA), Health Sciences, Nursing, or Arts & Science.",
  },
  {
    q: "Are Faculty Development Programmes available both online and on-campus?",
    a: "Yes. We deliver 1-day, 3-day, and 5-day FDPs on-campus across India as well as live online globally.",
  },
  {
    q: "How is pricing structured?",
    a: "After a brief discovery call, we share a tailored written proposal with programme design, itinerary, costs per participant, and timelines.",
  },
];

const FIELD =
  "w-full rounded-xl border border-[#E7DCC2] bg-[#FDFCF8] px-4 py-3 text-sm text-[#1E1B16] placeholder:text-[#A3967C] shadow-[inset_2px_2px_5px_rgba(154,116,20,0.07)] outline-none transition focus:border-[#C9A227] focus:bg-white focus:ring-4 focus:ring-[#C9A227]/15";

const LABEL =
  "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-[#7C6A45]";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const [orgType, setOrgType] = useState("international");
  const [name, setName] = useState("");
  const [institution, setInstitution] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const t = searchParams.get("type");
    const c = searchParams.get("country");
    if (t && ORG_TYPES.some((o) => o.value === t)) {
      setOrgType(t);
    }
    if (c) {
      setNotes(`Interested in ${c} programmes / partnerships.`);
    }
  }, [searchParams]);

  const buildMessage = () => {
    const typeLabel = ORG_TYPES.find((o) => o.value === orgType)?.label ?? orgType;
    return [
      `Hello GNOSIS Global,`,
      `Name: ${name || "-"}`,
      `Institution / Organization: ${institution || "-"}`,
      `Enquiry Type: ${typeLabel}`,
      `Email: ${email || "-"}`,
      `Phone: ${phone || "-"}`,
      `Details: ${notes || "-"}`,
    ].join("\n");
  };

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(buildMessage())}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const handleEmail = () => {
    const subject = `GNOSIS Global Enquiry — ${institution || name || "Institutional"}`;
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildMessage())}`;
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleWhatsApp}
      className="relative overflow-hidden rounded-3xl border border-[#E8DFC5] bg-white p-6 shadow-[0_24px_60px_rgba(6,27,71,0.10)] sm:p-8 lg:p-9"
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 gold-gradient-bg" />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A7414]">
            Start a conversation
          </div>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-[#1E1B16] sm:text-3xl">
            Institutional Enquiry
          </h2>
          <p className="mt-1.5 text-sm text-[#5A5346]">
            Tell us about your institution and goals — we&apos;ll reply with clear next steps.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8D9AE] bg-[#FBF6E6] px-3 py-1.5 text-[11px] font-semibold text-[#7C5B0C]">
          <Clock className="h-3.5 w-3.5 text-[#C9A227]" />
          1 working day reply
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={LABEL}>
            Your Name <span className="text-[#C9A227]">*</span>
          </label>
          <div className="relative">
            <User
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B08B2E]"
            />
            <input
              id="contact-name"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Dr. / Prof. / Ms. / Mr."
              className={`${FIELD} pl-11`}
            />
          </div>
        </div>
        <div>
          <label htmlFor="contact-institution" className={LABEL}>
            Institution / Organization <span className="text-[#C9A227]">*</span>
          </label>
          <div className="relative">
            <Building2
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B08B2E]"
            />
            <input
              id="contact-institution"
              required
              autoComplete="organization"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              placeholder="University / College / School"
              className={`${FIELD} pl-11`}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className={LABEL}>
            Work Email <span className="text-[#C9A227]">*</span>
          </label>
          <div className="relative">
            <Mail
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B08B2E]"
            />
            <input
              id="contact-email"
              required
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@institution.edu"
              className={`${FIELD} pl-11`}
            />
          </div>
        </div>
        <div>
          <label htmlFor="contact-phone" className={LABEL}>
            Phone / WhatsApp
          </label>
          <div className="relative">
            <Phone
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B08B2E]"
            />
            <input
              id="contact-phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 ..."
              className={`${FIELD} pl-11`}
            />
          </div>
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#7C6A45]">
          Enquiry Track
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {ORG_TYPES.map((o) => (
            <label key={o.value} className="relative block cursor-pointer">
              <input
                type="radio"
                name="orgType"
                value={o.value}
                checked={orgType === o.value}
                onChange={() => setOrgType(o.value)}
                className="peer sr-only"
              />
              <span className="flex h-full items-center rounded-xl border border-[#E7DCC2] bg-[#FDFCF8] py-2.5 pl-3.5 pr-9 text-[12.5px] font-medium leading-snug text-[#4A4234] transition peer-checked:border-[#C9A227] peer-checked:bg-[#FBF6E6] peer-checked:font-semibold peer-checked:text-[#7C5B0C] peer-checked:shadow-[inset_2px_2px_5px_rgba(201,162,39,0.16)] peer-focus-visible:ring-2 peer-focus-visible:ring-[#C9A227] peer-focus-visible:ring-offset-2 peer-hover:border-[#D8C48A]">
                {o.label}
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full border border-[#D8C48A] text-transparent transition peer-checked:border-[#C9A227] peer-checked:bg-[#C9A227] peer-checked:text-white"
              >
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="contact-notes" className={LABEL}>
          Programme Goals, Cohort Size &amp; Preferred Dates
        </label>
        <div className="relative">
          <PenLine
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-[#B08B2E]"
          />
          <textarea
            id="contact-notes"
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Tell us about your department, target country, FDP theme, or school requirements..."
            className={`${FIELD} min-h-[120px] resize-y pl-11`}
          />
        </div>
      </div>

      {submitted && (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#C9A227]/60 bg-[#FBF6E6] px-4 py-3 text-xs font-medium text-[#7C5B0C]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A227]" />
          <span>
            <strong className="font-bold">Your enquiry is ready.</strong> Send it
            in WhatsApp or your email app — we reply within one working day.
          </span>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="clay-whatsapp inline-flex flex-1 cursor-pointer items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] focus-visible:ring-offset-2"
        >
          <MessageSquare className="h-4 w-4" />
          Send via WhatsApp
        </button>
        <button
          type="button"
          onClick={handleEmail}
          className="clay-btn-light inline-flex flex-1 cursor-pointer items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] focus-visible:ring-offset-2"
        >
          <Mail className="h-4 w-4" />
          Send via Email
        </button>
      </div>
      <p className="mt-3 text-center text-[11px] text-[#8A7C63]">
        Your details are only used to respond to this enquiry.
      </p>
    </form>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      {/* Hero with contact header banner */}
      <section className="relative isolate overflow-hidden border-b border-[#E8DFC5] bg-[#03102B] sm:flex sm:min-h-[500px] sm:items-center lg:min-h-[560px]">
        <div className="relative h-52 w-full sm:absolute sm:inset-0 sm:h-full">
          <Image
            src="/images/hero/gnosis-global-contact-header.webp"
            alt="Golden paper plane flying toward a glowing globe with network connections and speech bubbles, symbolising reaching out to GNOSIS Global"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_center] sm:object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#03102B] via-[#03102B]/25 to-transparent sm:bg-gradient-to-r sm:from-[#03102B]/95 sm:via-[#05183F]/78 sm:via-45% sm:to-[#03102B]/40 lg:from-[#03102B]/92 lg:via-[#05183F]/45 lg:via-32% lg:to-transparent lg:to-60%"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden sm:block bg-gradient-to-b from-[#03102B]/40 via-transparent to-[#03102B]/50 lg:from-[#03102B]/15 lg:to-[#03102B]/22"
          />
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 pt-8 sm:py-16">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#E5C158] mb-3">
              Contact Us
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold text-white leading-[1.05] drop-shadow-[0_2px_14px_rgba(0,0,0,0.35)]">
              Let&apos;s Build Something Measurable Together.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
              Reach out for international partnerships, school strategy, college
              advisory, or Faculty Development Programs. We reply within one
              working day.
            </p>
          </div>
        </div>
      </section>

      {/* Contact content */}
      <section className="relative overflow-hidden bg-[#FAF8F2] py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-32 h-[480px] w-[480px] rounded-full bg-[#E5C158]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-44 bottom-0 h-[420px] w-[420px] rounded-full bg-[#123A7A]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(154,116,20,0.10)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Info */}
          <div className="order-2 space-y-6 lg:order-1 lg:col-span-5">
            {/* Direct channels */}
            <div className="clay-navy relative overflow-hidden rounded-3xl p-5 text-white sm:p-7 lg:p-5 xl:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full border border-[#E5C158]/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-10 h-32 w-32 rounded-full border border-[#E5C158]/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 h-52 w-52 rounded-full bg-[#3B78E0]/20 blur-3xl"
              />

              <div className="relative">
                <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E5C158]">
                  Talk to us
                </div>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-[28px]">
                  Direct Channels
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                  Reach a person, not a ticket — we reply within one working day.
                </p>

                <div className="mt-5 space-y-3">
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3 transition hover:border-[#E5C158]/45 hover:bg-white/[0.11] sm:gap-3.5 sm:p-3.5 lg:gap-3 lg:p-3 xl:gap-3.5 xl:p-3.5"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br sm:h-11 sm:w-11 from-[#F8E5A6] via-[#E5C158] to-[#C9A227] text-[#3A2A06] shadow-[inset_2px_2px_4px_rgba(255,255,255,0.55),inset_-2px_-2px_4px_rgba(124,91,12,0.35),0_6px_14px_rgba(0,0,0,0.35)]">
                      <Phone className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#E5C158]">
                        Call
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-white break-words">
                        {SITE_CONFIG.phone}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="ml-auto hidden h-4 w-4 shrink-0 text-white/30 transition group-hover:translate-x-0.5 group-hover:text-[#E5C158] sm:block lg:hidden xl:block"
                    />
                  </a>

                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3 transition hover:border-[#E5C158]/45 hover:bg-white/[0.11] sm:gap-3.5 sm:p-3.5 lg:gap-3 lg:p-3 xl:gap-3.5 xl:p-3.5"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br sm:h-11 sm:w-11 from-[#F8E5A6] via-[#E5C158] to-[#C9A227] text-[#3A2A06] shadow-[inset_2px_2px_4px_rgba(255,255,255,0.55),inset_-2px_-2px_4px_rgba(124,91,12,0.35),0_6px_14px_rgba(0,0,0,0.35)]">
                      <Mail className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#E5C158]">
                        Email
                      </span>
                      <span className="mt-0.5 block text-[13px] font-semibold text-white break-words sm:text-sm">
                        {SITE_CONFIG.email}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="ml-auto hidden h-4 w-4 shrink-0 text-white/30 transition group-hover:translate-x-0.5 group-hover:text-[#E5C158] sm:block lg:hidden xl:block"
                    />
                  </a>

                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3 sm:gap-3.5 sm:p-3.5 lg:gap-3 lg:p-3 xl:gap-3.5 xl:p-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br sm:h-11 sm:w-11 from-[#F8E5A6] via-[#E5C158] to-[#C9A227] text-[#3A2A06] shadow-[inset_2px_2px_4px_rgba(255,255,255,0.55),inset_-2px_-2px_4px_rgba(124,91,12,0.35),0_6px_14px_rgba(0,0,0,0.35)]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#E5C158]">
                        Based in
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-white break-words">
                        {SITE_CONFIG.location}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Brochure */}
            <a
              href={SITE_CONFIG.brochurePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-[#E8DFC5] bg-white p-4 shadow-[0_10px_26px_rgba(6,27,71,0.06)] transition hover:-translate-y-0.5 hover:border-[#C9A227] hover:shadow-[0_14px_32px_rgba(154,116,20,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] focus-visible:ring-offset-2"
            >
              <span className="clay-icon inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-[#9A7414]">
                <FileDown className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-[#1E1B16]">
                  Download Company Brochure{" "}
                  <span className="text-[#9A7414]">(PDF)</span>
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-[#5A5346]">
                  Programmes, partnerships &amp; institutional credentials
                </span>
              </span>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full gold-gradient-bg text-white shadow-[0_6px_14px_rgba(154,116,20,0.3)] transition group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>

            {/* Quick answers */}
            <div className="rounded-3xl border border-[#E8DFC5] bg-white p-6 shadow-[0_14px_34px_rgba(6,27,71,0.06)] sm:p-7">
              <div className="flex items-center gap-3">
                <span className="clay-icon inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#9A7414]">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A7414]">
                    Before you write
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1E1B16]">
                    Quick Answers
                  </h3>
                </div>
              </div>

              <div className="mt-4 divide-y divide-[#EFE6D2]">
                {FAQS.map((f, i) => (
                  <details
                    key={f.q}
                    name="contact-faq"
                    open={i === 0}
                    className="group py-3.5"
                  >
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-[13.5px] font-semibold leading-snug text-[#1E1B16] marker:content-none [&::-webkit-details-marker]:hidden">
                      <span>{f.q}</span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#E8D9AE] bg-[#FBF6E6] text-[#9A7414] transition-transform duration-200 group-open:rotate-45"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </summary>
                    <p className="mt-2 pr-9 text-[13px] leading-relaxed text-[#5A5346]">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[680px] animate-pulse rounded-3xl border border-[#E8DFC5] bg-white/70" />
              }
            >
              <ContactFormInner />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
