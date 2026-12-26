"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/data/gnosis";

export default function FundingReadinessForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    idea: "",
  });
  const [sent, setSent] = useState(false);

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [key]: e.target.value });

  const buildMessage = () =>
    [
      "Hello GNOSIS Global,",
      "Funding Readiness – Free Initial 1-on-1 Session",
      `Name: ${form.name || "-"}`,
      `College / Institution: ${form.college || "-"}`,
      `Email: ${form.email || "-"}`,
      `Phone / WhatsApp: ${form.phone || "-"}`,
      `Project Idea: ${form.idea || "-"}`,
    ].join("\n");

  const sendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(
      `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(buildMessage())}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
  };

  const sendEmail = () => {
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      "Funding Readiness Session Request"
    )}&body=${encodeURIComponent(buildMessage())}`;
    setSent(true);
  };

  const field =
    "w-full bg-white border border-[#E8DFC5] focus:border-[#C9A227] outline-none rounded-lg px-3.5 py-2.5 text-sm";

  return (
    <form
      onSubmit={sendWhatsApp}
      className="clay-shadow bg-white border-2 border-[#C9A227] rounded-2xl p-5 space-y-4"
    >
      <div className="text-xs font-bold uppercase tracking-widest text-[#9A7414]">
        Book for your Funding Readiness
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-[#5A5346] mb-1">
            Your Name *
          </label>
          <input required value={form.name} onChange={update("name")} placeholder="Your full name" className={field} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#5A5346] mb-1">
            College / Institution *
          </label>
          <input required value={form.college} onChange={update("college")} placeholder="College name" className={field} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#5A5346] mb-1">
            Email *
          </label>
          <input required type="email" value={form.email} onChange={update("email")} placeholder="name@college.edu" className={field} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#5A5346] mb-1">
            Phone / WhatsApp *
          </label>
          <input required value={form.phone} onChange={update("phone")} placeholder="+91 ..." className={field} />
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-[#5A5346] mb-1">
          Project Idea *
        </label>
        <textarea
          required
          rows={3}
          value={form.idea}
          onChange={update("idea")}
          placeholder="Describe your idea in a few lines..."
          className={field}
        />
      </div>
      {sent && (
        <div className="flex items-center gap-2 text-xs font-medium text-[#7C5B0C] bg-[#FBF6E6] border border-[#C9A227] rounded-lg px-3.5 py-2.5">
          <CheckCircle2 className="w-4 h-4 text-[#C9A227]" />
          Your request is ready. We will review your idea and call you for a free session.
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 gold-gradient-bg text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:opacity-95 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          Send via WhatsApp
        </button>
        <button
          type="button"
          onClick={sendEmail}
          className="inline-flex items-center gap-2 bg-white border border-[#C9A227] text-[#7C5B0C] text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#FBF6E6] cursor-pointer"
        >
          <Mail className="w-4 h-4" />
          Send via Email
        </button>
      </div>
    </form>
  );
}
