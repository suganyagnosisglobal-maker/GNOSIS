"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Mail, MessageSquare, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/gnosis";
import { PRELOADER_FADE_EVENT } from "./GnosisPreloader";

const STORAGE_KEY = "gnosis_lead_popup_seen";

type LeadForm = {
  name: string;
  email: string;
  phone: string;
  intake: string;
  qualification: string;
  destination: string;
};

const EMPTY_FORM: LeadForm = {
  name: "",
  email: "",
  phone: "",
  intake: "",
  qualification: "",
  destination: "",
};

const FIELD =
  "mt-1 w-full border-0 border-b border-[#CDBE97] bg-transparent px-0 py-2 text-[15px] text-[#1E1B16] placeholder:text-[#A3967C]/80 outline-none transition focus:border-[#C9A227]";

const LABEL =
  "block text-[11px] font-bold uppercase tracking-[0.1em] text-[#7C6A45] transition-colors group-focus-within:text-[#9A7414]";

export default function LeadPopup() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState<LeadForm>(EMPTY_FORM);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<Element | null>(null);

  // Show once per browser session, after the preloader (if any) has faded out.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      // sessionStorage unavailable — still show the popup
    }
    if (seen) return;

    let timer = 0;
    const show = (delay: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        previousFocus.current = document.activeElement;
        setOpen(true);
      }, delay);
    };

    const onPreloaderFade = () => show(750);
    if (document.documentElement.dataset.preloader === "active") {
      window.addEventListener(PRELOADER_FADE_EVENT, onPreloaderFade, { once: true });
      // Safety net in case the preloader never announces its fade.
      timer = window.setTimeout(() => show(0), 5000);
    } else {
      show(900);
    }

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(PRELOADER_FADE_EVENT, onPreloaderFade);
    };
  }, []);

  const close = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
    setOpen(false);
    (previousFocus.current as HTMLElement | null)?.focus?.();
  }, []);

  // Lock scroll, move focus into the dialog, close on Escape, keep Tab inside.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const nodes = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const focusable = Array.from(nodes).filter((el) => el.offsetParent !== null);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  if (!open) return null;

  const update =
    (key: keyof LeadForm) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm({ ...form, [key]: e.target.value });

  const buildMessage = () =>
    [
      "Hello GNOSIS Global,",
      "I'd like personalised guidance.",
      `Full Name: ${form.name || "-"}`,
      `Email Id: ${form.email || "-"}`,
      `Contact No.: ${form.phone || "-"}`,
      `Preferred Intake: ${form.intake || "-"}`,
      `Highest Qualification: ${form.qualification || "-"}`,
      `Preferred Study Destination: ${form.destination || "-"}`,
    ].join("\n");

  const waUrl = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(buildMessage())}`;
  const mailUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    "GNOSIS Global — Personalised Guidance Request"
  )}&body=${encodeURIComponent(buildMessage())}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const firstName = form.name.trim().split(/\s+/)[0];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div
        aria-hidden="true"
        onClick={close}
        className="absolute inset-0 bg-[#03102B]/75 backdrop-blur-sm"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-popup-title"
        tabIndex={-1}
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E8DFC5] bg-white shadow-[0_30px_80px_rgba(3,16,43,0.5)] outline-none"
      >
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 gold-gradient-bg" />

        <button
          type="button"
          onClick={close}
          aria-label="Close popup"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl clay-navy text-[#F2D680] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] focus-visible:ring-offset-2 sm:right-5 sm:top-5"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="max-h-[92svh] overflow-y-auto p-3 sm:p-5">
          <div className="rounded-[1.25rem] bg-[#F7F2E6] p-4 sm:p-7 lg:p-8">
            {sent ? (
              <div className="py-6 text-center sm:py-10">
                <span className="clay-icon mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl text-[#9A7414]">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h2
                  id="lead-popup-title"
                  className="mt-4 font-display text-2xl font-bold text-[#1E1B16] sm:text-3xl"
                >
                  Thank you{firstName ? `, ${firstName}` : ""}!
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5A5346]">
                  Your enquiry is ready. Send it to our team on WhatsApp or by
                  email and we&apos;ll reply within one working day.
                </p>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="clay-whatsapp inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] focus-visible:ring-offset-2"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Open WhatsApp
                  </a>
                  <a
                    href={mailUrl}
                    className="clay-btn-light inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] focus-visible:ring-offset-2"
                  >
                    <Mail className="h-4 w-4" />
                    Send via Email
                  </a>
                </div>
              </div>
            ) : (
              <>
                <div className="pr-12">
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A7414]">
                    GNOSIS Global
                  </div>
                  <h2
                    id="lead-popup-title"
                    className="mt-1.5 font-display text-[22px] font-bold leading-tight text-[#1E1B16] sm:text-3xl"
                  >
                    Plan Your Global Journey
                  </h2>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#5A5346] sm:text-sm">
                    Share a few details and our team will get in touch within
                    one working day.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-4 sm:mt-6">
                  <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 sm:gap-y-5">
                    <label className="group block">
                      <span className={LABEL}>
                        Full Name <span className="text-[#C9A227]">*</span>
                      </span>
                      <input
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={update("name")}
                        placeholder="Your full name"
                        className={FIELD}
                      />
                    </label>
                    <label className="group block">
                      <span className={LABEL}>
                        Email Id <span className="text-[#C9A227]">*</span>
                      </span>
                      <input
                        required
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={update("email")}
                        placeholder="name@example.com"
                        className={FIELD}
                      />
                    </label>
                    <label className="group block">
                      <span className={LABEL}>Contact No.</span>
                      <input
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={update("phone")}
                        placeholder="+91 ..."
                        className={FIELD}
                      />
                    </label>
                    <label className="group block">
                      <span className={LABEL}>Preferred Intake</span>
                      <input
                        value={form.intake}
                        onChange={update("intake")}
                        placeholder="e.g. Fall 2027"
                        className={FIELD}
                      />
                    </label>
                    <label className="group block">
                      <span className={LABEL}>Highest Qualification</span>
                      <input
                        value={form.qualification}
                        onChange={update("qualification")}
                        placeholder="e.g. Bachelor's / Master's"
                        className={FIELD}
                      />
                    </label>
                    <label className="group block">
                      <span className={LABEL}>Preferred Study Destination</span>
                      <input
                        value={form.destination}
                        onChange={update("destination")}
                        placeholder="Country or university"
                        className={FIELD}
                      />
                    </label>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-4 sm:mt-6">
                    <button
                      type="submit"
                      className="clay-btn inline-flex cursor-pointer items-center gap-2 px-7 py-3 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] focus-visible:ring-offset-2"
                    >
                      Submit Now
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <span className="text-xs text-[#7B705C]">
                      We reply within one working day.
                    </span>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
