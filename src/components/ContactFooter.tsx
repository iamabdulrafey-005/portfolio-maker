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
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Magnetic } from "./MagneticButton";
import { SpotlightCard } from "./SpotlightCard";

interface ContactFooterProps {
  professorMode: boolean;
  onToast: (msg: string) => void;
}

export function ContactFooter({ professorMode, onToast }: ContactFooterProps) {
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
      onToast(`${label} copied to clipboard`);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onToast(`${label}: ${value}`);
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
    onToast("Inquiry prepared! Opening mail client fallback or copy email.");
  };

  const mailtoHref = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
    subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`
  )}&body=${encodeURIComponent(
    `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
  )}`;

  return (
    <footer
      id="contact"
      className="relative border-t border-white/[0.08] bg-black/40 pt-20 pb-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Let's Connect + Instant Copy */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
              06 / Contact & Global Academic Links
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Let&apos;s Connect for 2027 Research & Engineering
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#94A3B8]">
              Open to international university research placements, undergraduate
              visiting fellowships, and software engineering internships. Based in
              Lahore, Pakistan — ready for global collaboration.
            </p>

            {/* Instant Copy Email & Academic Contact Cards */}
            <div className="mt-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[rgba(15,18,25,0.72)] px-4 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-cyan-300" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      Personal Email
                    </p>
                    <p className="truncate font-mono text-xs text-[#F8FAFC] sm:text-sm">
                      {PROFILE.contact.email}
                    </p>
                  </div>
                </div>
                <Magnetic disabled={professorMode}>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy("personal", PROFILE.contact.email, "Email")
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-500/15 px-3 py-1.5 font-mono text-xs font-medium text-cyan-200 transition hover:bg-cyan-500/25"
                  >
                    {copiedKey === "personal" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-300" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[rgba(15,18,25,0.72)] px-4 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-indigo-300" />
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
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-[#E2E8F0] transition hover:border-indigo-400/40"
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

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[rgba(15,18,25,0.72)] px-4 py-3">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-emerald-300" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      Direct Phone / WhatsApp
                    </p>
                    <p className="font-mono text-xs text-[#F8FAFC] sm:text-sm">
                      {PROFILE.contact.phone}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy("phone", PROFILE.contact.phone, "Phone number")
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-[#E2E8F0] transition hover:border-emerald-400/40"
                >
                  {copiedKey === "phone" ? (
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
            </div>

            {/* External Profile Links */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-[#F8FAFC] transition hover:border-cyan-400/50"
              >
                <Github className="h-4 w-4 text-cyan-300" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 text-[#94A3B8]" />
              </a>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-[#F8FAFC] transition hover:border-indigo-400/50"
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

          {/* Right: Minimalist Validated Contact Form */}
          <div className="lg:col-span-6">
            <SpotlightCard
              enableTilt={!professorMode}
              spotlightColor="rgba(99, 102, 241, 0.2)"
              className="h-full"
            >
              <div className="p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                  Send a Direct Message
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  For research supervision, university admissions, or SWE roles.
                </p>

                {submitted ? (
                  <div className="mt-6 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-5">
                    <p className="font-display text-base font-bold text-emerald-300">
                      Message Ready to Dispatch
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                      Thanks, {name}. Click below to send directly via your
                      default mail application, or reset the form.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-black transition hover:bg-emerald-400"
                      >
                        <Send className="h-3.5 w-3.5" />
                        Open in Mail App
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
                        Write Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block font-mono text-[11px] text-[#94A3B8]"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Prof. / Hiring Lead"
                          className="w-full rounded-xl border border-white/[0.1] bg-black/40 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#475569] focus:border-cyan-400/60 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block font-mono text-[11px] text-[#94A3B8]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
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
                        htmlFor="contact-subject"
                        className="mb-1.5 block font-mono text-[11px] text-[#94A3B8]"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="2027 Research Placement / SWE Internship"
                        className="w-full rounded-xl border border-white/[0.1] bg-black/40 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#475569] focus:border-cyan-400/60 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block font-mono text-[11px] text-[#94A3B8]"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share details regarding research collaboration, admissions, or engineering roles..."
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
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.3)] transition hover:shadow-[0_0_32px_rgba(34,211,238,0.4)]"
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

        {/* Bottom Copyright Strip */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#64748B] sm:flex-row">
          <p>
            © 2026 {PROFILE.name}. Built with Next.js App Router, React 19,
            Tailwind CSS & WebGL.
          </p>
          <p className="font-mono text-[11px]">
            Press <span className="text-cyan-300">Ctrl+K</span> /{" "}
            <span className="text-cyan-300">⌘K</span> for Command Palette
          </p>
        </div>
      </div>
    </footer>
  );
}
