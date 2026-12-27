"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, Phone, MapPin, FileDown, MessageSquare, CheckCircle2 } from "lucide-react";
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
    <form onSubmit={handleWhatsApp} className="bg-[#FAF8F2] border border-[#E8DFC5] rounded-2xl p-6 sm:p-8 space-y-5">
      <h2 className="font-display text-2xl font-bold text-[#1E1B16]">
        Institutional Enquiry
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#5A5346] mb-1.5">
            Your Name *
          </label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Dr. / Prof. / Ms. / Mr."
            className="w-full bg-white border border-[#E8DFC5] focus:border-[#C9A227] outline-none rounded-lg px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#5A5346] mb-1.5">
            Institution / Organization *
          </label>
          <input
            required
            value={institution}
            onChange={(e) => setInstitution(e.target.value)}
            placeholder="University / College / School"
            className="w-full bg-white border border-[#E8DFC5] focus:border-[#C9A227] outline-none rounded-lg px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#5A5346] mb-1.5">
            Work Email *
          </label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@institution.edu"
            className="w-full bg-white border border-[#E8DFC5] focus:border-[#C9A227] outline-none rounded-lg px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#5A5346] mb-1.5">
            Phone / WhatsApp
          </label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="w-full bg-white border border-[#E8DFC5] focus:border-[#C9A227] outline-none rounded-lg px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#5A5346] mb-1.5">
          Enquiry Track
        </label>
        <select
          value={orgType}
          onChange={(e) => setOrgType(e.target.value)}
          className="w-full bg-white border border-[#E8DFC5] focus:border-[#C9A227] outline-none rounded-lg px-3.5 py-2.5 text-sm"
        >
          {ORG_TYPES.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#5A5346] mb-1.5">
          Programme Goals, Cohort Size &amp; Preferred Dates
        </label>
        <textarea
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us about your department, target country, FDP theme, or school requirements..."
          className="w-full bg-white border border-[#E8DFC5] focus:border-[#C9A227] outline-none rounded-lg px-3.5 py-2.5 text-sm"
        />
      </div>

      {submitted && (
        <div className="flex items-center gap-2 text-xs font-medium text-[#7C5B0C] bg-[#FBF6E6] border border-[#C9A227] rounded-lg px-3.5 py-2.5">
          <CheckCircle2 className="w-4 h-4 text-[#C9A227]" />
          Your enquiry has been prepared — we reply within one working day.
        </div>
      )}

      <div className="flex flex-wrap gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex items-center gap-2 gold-gradient-bg text-white text-sm font-semibold px-6 py-3 rounded-xl hover:opacity-95 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          Send via WhatsApp
        </button>
        <button
          type="button"
          onClick={handleEmail}
          className="inline-flex items-center gap-2 bg-white border border-[#C9A227] text-[#7C5B0C] text-sm font-semibold px-6 py-3 rounded-xl hover:bg-[#FBF6E6] cursor-pointer"
        >
          <Mail className="w-4 h-4" />
          Send via Email
        </button>
      </div>
    </form>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-white text-[#1E1B16]">
      <section className="bg-white border-b border-[#E8DFC5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414] mb-2">
            Contact Us
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E1B16] max-w-3xl">
            Let&apos;s Build Something Measurable Together.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#5A5346] max-w-2xl">
            Reach out for international partnerships, school strategy, college
            advisory, or Faculty Development Programs. We reply within one
            working day.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E8DFC5] rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#1E1B16]">
                Direct Channels
              </h2>
              <div className="space-y-3 text-sm text-[#5A5346]">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C9A227]" />
                  <a href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`} className="hover:text-[#9A7414]">
                    {SITE_CONFIG.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C9A227]" />
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#9A7414]">
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#C9A227]" />
                  <span>{SITE_CONFIG.location}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E8DFC5]">
                <a
                  href={SITE_CONFIG.brochurePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#7C5B0C] bg-[#FBF6E6] border border-[#DFD1A7] px-4 py-2.5 rounded-lg hover:border-[#C9A227]"
                >
                  <FileDown className="w-4 h-4 text-[#C9A227]" />
                  Download Company Brochure (PDF)
                </a>
              </div>
            </div>

            <div className="bg-[#FAF8F2] border border-[#E8DFC5] rounded-2xl p-6 space-y-4">
              <h3 className="font-display text-xl font-bold text-[#1E1B16]">
                Quick Answers
              </h3>
              <div className="space-y-3">
                {FAQS.map((f) => (
                  <div key={f.q} className="border-b border-[#E8DFC5] pb-3 last:border-none last:pb-0">
                    <div className="font-semibold text-xs text-[#7C5B0C] mb-1">
                      {f.q}
                    </div>
                    <p className="text-xs text-[#5A5346] leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <Suspense fallback={<div className="p-8 bg-[#FAF8F2] rounded-2xl">Loading form...</div>}>
              <ContactFormInner />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
