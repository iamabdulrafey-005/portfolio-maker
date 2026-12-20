"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Send,
} from "lucide-react";
import { usePortfolioApp } from "@/components/AppShell";
import { Magnetic } from "@/components/MagneticButton";
import { SpotlightCard } from "@/components/SpotlightCard";
import { PROFILE } from "@/data/portfolio";

export default function ContactPage() {
  const { professorMode, showToast } = usePortfolioApp();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (key: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      showToast(`${label} copied to clipboard!`);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      showToast(`${label}: ${value}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitted(true);
    showToast("Message ready to send!");
  };

  const mailtoHref = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
    subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`
  )}&body=${encodeURIComponent(
    `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
  )}`;

  return (
    <main className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6">
      <header className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
          07 / CONTACT
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
          Connect for 2027 Research &amp; SWE Roles
        </h1>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Direct Action Cards */}
        <div className="space-y-4 lg:col-span-6">
          {/* Personal Email */}
          <SpotlightCard enableTilt={!professorMode}>
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                    Personal Email
                  </p>
                  <p className="truncate font-mono text-xs text-[#F8FAFC] sm:text-sm">
                    {PROFILE.contact.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy("personal", PROFILE.contact.email, "Personal email")
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 font-mono text-xs font-medium text-cyan-200 transition hover:bg-cyan-500/25"
              >
                {copiedKey === "personal" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </SpotlightCard>

          {/* University Email */}
          <SpotlightCard enableTilt={!professorMode}>
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                    University Email (Qarshi University)
                  </p>
                  <p className="truncate font-mono text-xs text-[#F8FAFC] sm:text-sm">
                    {PROFILE.contact.universityEmail}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    "uni",
                    PROFILE.contact.universityEmail,
                    "University email"
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-[#E2E8F0] transition hover:border-indigo-400/40"
              >
                {copiedKey === "uni" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </SpotlightCard>

          {/* WhatsApp + Location */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SpotlightCard enableTilt={!professorMode}>
              <a
                href={PROFILE.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-5 transition hover:bg-white/[0.02]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                    <MessageSquare className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      WhatsApp
                    </p>
                    <p className="font-mono text-xs text-[#F8FAFC]">
                      {PROFILE.contact.phone}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-emerald-300" />
              </a>
            </SpotlightCard>

            <SpotlightCard enableTilt={!professorMode}>
              <div className="flex items-center gap-3 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.04] text-cyan-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                    Location
                  </p>
                  <p className="font-mono text-xs text-[#F8FAFC]">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* GitHub, LinkedIn, CV */}
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[rgba(13,16,24,0.78)] px-4 py-2.5 text-xs font-medium text-[#F8FAFC] transition hover:border-cyan-400/50"
            >
              <Github className="h-4 w-4 text-cyan-300" />
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3 text-[#94A3B8]" />
            </a>

            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[rgba(13,16,24,0.78)] px-4 py-2.5 text-xs font-medium text-[#F8FAFC] transition hover:border-indigo-400/50"
            >
              <Linkedin className="h-4 w-4 text-indigo-300" />
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3 text-[#94A3B8]" />
            </a>

            <a
              href={PROFILE.contact.cvPath}
              download="Abdul_Rafay_CV.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/40 bg-indigo-500/15 px-4 py-2.5 text-xs font-semibold text-indigo-100 transition hover:bg-indigo-500/25"
            >
              <Download className="h-4 w-4 text-cyan-300" />
              <span>Download CV (PDF)</span>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-6">
          <SpotlightCard enableTilt={!professorMode} className="h-full">
            <div className="p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
                Send a Direct Inquiry
              </h2>
              <p className="mt-1 text-xs text-[#94A3B8]">
                For research supervision, university admissions, or SWE roles.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-5">
                  <p className="font-display text-base font-bold text-emerald-300">
                    Inquiry Ready to Send
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                    Thank you, {name}. Open your default email app below to
                    send directly to {PROFILE.contact.email}.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-black transition hover:bg-emerald-400"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Open in Mail Client
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setSubject("");
                        setMessage("");
                      }}
                      className="rounded-xl border border-white/[0.12] px-4 py-2 text-xs text-[#E2E8F0] hover:bg-white/[0.05]"
                    >
                      Reset Form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="c-name"
                        className="mb-1.5 block font-mono text-[11px] text-[#94A3B8]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Prof. / Engineering Lead"
                        className="w-full rounded-xl border border-white/[0.1] bg-black/40 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#475569] focus:border-cyan-400/60 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="c-email"
                        className="mb-1.5 block font-mono text-[11px] text-[#94A3B8]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@university.edu"
                        className="w-full rounded-xl border border-white/[0.1] bg-black/40 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#475569] focus:border-cyan-400/60 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="c-subject"
                      className="mb-1.5 block font-mono text-[11px] text-[#94A3B8]"
                    >
                      Subject
                    </label>
                    <input
                      id="c-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="2027 Research Placement / SWE Internship"
                      className="w-full rounded-xl border border-white/[0.1] bg-black/40 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#475569] focus:border-cyan-400/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="c-message"
                      className="mb-1.5 block font-mono text-[11px] text-[#94A3B8]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details regarding research collaboration, admissions, or software engineering roles..."
                      className="w-full resize-none rounded-xl border border-white/[0.1] bg-black/40 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#475569] focus:border-cyan-400/60 focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                      {error}
                    </p>
                  )}

                  <Magnetic disabled={professorMode} className="w-full">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.3)] transition hover:brightness-110"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </button>
                  </Magnetic>
                </form>
              )}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </main>
  );
}
