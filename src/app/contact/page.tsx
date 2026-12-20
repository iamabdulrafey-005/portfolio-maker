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
  MessageCircle,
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

  const formattedMessage = `From: ${name.trim() || "Visitor"} (${
    email.trim() || "no-email"
  })\nSubject: ${subject.trim() || "Portfolio Inquiry"}\n\n${message.trim()}`;

  const mailtoHref = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
    subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`
  )}&body=${encodeURIComponent(formattedMessage)}`;

  const whatsappSendHref = `${PROFILE.contact.whatsapp}?text=${encodeURIComponent(
    message.trim()
      ? `Hi Abdul Rafay! I'm ${name.trim() || "reaching out"} (${
          email.trim() || "via portfolio"
        }).\n\n${message.trim()}`
      : "Hi Abdul Rafay, I saw your portfolio and would like to connect."
  )}`;

  return (
    <main className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6">
      <header className="mb-10">
        <p
          style={{ color: "var(--accent-1)" }}
          className="font-mono text-xs font-semibold uppercase tracking-[0.22em]"
        >
          07 / CONTACT
        </p>
        <h1
          style={{ color: "var(--text-main)" }}
          className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl"
        >
          Connect for 2027 Research &amp; SWE Roles
        </h1>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Direct Action Cards */}
        <div className="space-y-4 lg:col-span-6">
          <SpotlightCard enableTilt={!professorMode}>
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  style={{
                    backgroundColor: "var(--wash-1)",
                    borderColor: "var(--card-border)",
                    color: "var(--accent-1)",
                  }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                >
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p
                    style={{ color: "var(--text-subtle)" }}
                    className="font-mono text-[10px] uppercase tracking-wider"
                  >
                    Personal Email
                  </p>
                  <p
                    style={{ color: "var(--text-main)" }}
                    className="truncate font-mono text-xs font-medium sm:text-sm"
                  >
                    {PROFILE.contact.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy("personal", PROFILE.contact.email, "Personal email")
                }
                style={{
                  backgroundColor: "var(--wash-1)",
                  borderColor: "var(--accent-1)",
                  color: "var(--accent-1)",
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition hover:opacity-85"
              >
                {copiedKey === "personal" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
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

          <SpotlightCard enableTilt={!professorMode}>
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  style={{
                    backgroundColor: "var(--wash-2)",
                    borderColor: "var(--card-border)",
                    color: "var(--accent-2)",
                  }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                >
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p
                    style={{ color: "var(--text-subtle)" }}
                    className="font-mono text-[10px] uppercase tracking-wider"
                  >
                    University Email (Qarshi University)
                  </p>
                  <p
                    style={{ color: "var(--text-main)" }}
                    className="truncate font-mono text-xs font-medium sm:text-sm"
                  >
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
                style={{
                  backgroundColor: "var(--pill-bg)",
                  borderColor: "var(--card-border)",
                  color: "var(--text-main)",
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition hover:opacity-85"
              >
                {copiedKey === "uni" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SpotlightCard enableTilt={!professorMode}>
              <a
                href={PROFILE.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-5 transition hover:opacity-85"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <p
                      style={{ color: "var(--text-subtle)" }}
                      className="font-mono text-[10px] uppercase tracking-wider"
                    >
                      WhatsApp Direct
                    </p>
                    <p
                      style={{ color: "var(--text-main)" }}
                      className="font-mono text-xs font-semibold"
                    >
                      {PROFILE.contact.phone}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-emerald-500" />
              </a>
            </SpotlightCard>

            <SpotlightCard enableTilt={!professorMode}>
              <div className="flex items-center gap-3 p-5">
                <span
                  style={{
                    backgroundColor: "var(--pill-bg)",
                    borderColor: "var(--card-border)",
                    color: "var(--accent-1)",
                  }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                >
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p
                    style={{ color: "var(--text-subtle)" }}
                    className="font-mono text-[10px] uppercase tracking-wider"
                  >
                    Location
                  </p>
                  <p
                    style={{ color: "var(--text-main)" }}
                    className="font-mono text-xs font-semibold"
                  >
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: "var(--card-inner)",
                borderColor: "var(--card-border)",
                color: "var(--text-main)",
              }}
              className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold shadow-sm transition hover:opacity-85"
            >
              <Github className="h-4 w-4" style={{ color: "var(--accent-1)" }} />
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>

            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: "var(--card-inner)",
                borderColor: "var(--card-border)",
                color: "var(--text-main)",
              }}
              className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold shadow-sm transition hover:opacity-85"
            >
              <Linkedin className="h-4 w-4" style={{ color: "var(--accent-2)" }} />
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>

            <a
              href={PROFILE.contact.cvPath}
              download="Abdul_Rafay_CV.pdf"
              style={{
                background:
                  "linear-gradient(135deg, var(--accent-1), var(--accent-2))",
              }}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110"
            >
              <Download className="h-4 w-4" />
              <span>Download CV (PDF)</span>
            </a>
          </div>
        </div>

        {/* Contact Form with Direct Email & WhatsApp Dispatch */}
        <div className="lg:col-span-6">
          <SpotlightCard enableTilt={!professorMode} className="h-full">
            <div className="p-6 sm:p-7">
              <h2
                style={{ color: "var(--text-main)" }}
                className="font-display text-xl font-bold"
              >
                Send a Direct Inquiry
              </h2>
              <p
                style={{ color: "var(--text-muted)" }}
                className="mt-1 text-xs"
              >
                Send via Email or jump straight into WhatsApp with your message
                prefilled.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-5">
                  <p className="font-display text-base font-bold text-emerald-600 dark:text-emerald-300">
                    Inquiry Ready to Send
                  </p>
                  <p
                    style={{ color: "var(--text-muted)" }}
                    className="mt-2 text-xs leading-relaxed"
                  >
                    Thank you, {name}. Choose your preferred channel below:
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href={whatsappSendHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Send on WhatsApp
                    </a>
                    <a
                      href={mailtoHref}
                      style={{
                        background:
                          "linear-gradient(135deg, var(--accent-1), var(--accent-2))",
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Open Mail Client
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
                      style={{
                        borderColor: "var(--card-border)",
                        color: "var(--text-main)",
                      }}
                      className="rounded-xl border px-4 py-2 text-xs font-medium"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="c-name"
                        style={{ color: "var(--text-muted)" }}
                        className="mb-1.5 block font-mono text-[11px]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Prof. / Engineering Lead"
                        style={{
                          backgroundColor: "var(--input-bg)",
                          borderColor: "var(--card-border)",
                          color: "var(--text-main)",
                        }}
                        className="w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[var(--accent-1)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="c-email"
                        style={{ color: "var(--text-muted)" }}
                        className="mb-1.5 block font-mono text-[11px]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@university.edu"
                        style={{
                          backgroundColor: "var(--input-bg)",
                          borderColor: "var(--card-border)",
                          color: "var(--text-main)",
                        }}
                        className="w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[var(--accent-1)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="c-subject"
                      style={{ color: "var(--text-muted)" }}
                      className="mb-1.5 block font-mono text-[11px]"
                    >
                      Subject
                    </label>
                    <input
                      id="c-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="2027 Research Placement / SWE Internship"
                      style={{
                        backgroundColor: "var(--input-bg)",
                        borderColor: "var(--card-border)",
                        color: "var(--text-main)",
                      }}
                      className="w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[var(--accent-1)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="c-message"
                      style={{ color: "var(--text-muted)" }}
                      className="mb-1.5 block font-mono text-[11px]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details regarding research collaboration, admissions, or software engineering roles..."
                      style={{
                        backgroundColor: "var(--input-bg)",
                        borderColor: "var(--card-border)",
                        color: "var(--text-main)",
                      }}
                      className="w-full resize-none rounded-xl border px-3.5 py-2.5 text-sm focus:border-[var(--accent-1)] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p className="rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300">
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Magnetic disabled={professorMode} className="w-full">
                      <button
                        type="submit"
                        style={{
                          background:
                            "linear-gradient(135deg, var(--accent-1), var(--accent-2))",
                        }}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold text-white shadow-md transition hover:brightness-110"
                      >
                        <Send className="h-4 w-4" />
                        <span>Prepare Email</span>
                      </button>
                    </Magnetic>

                    <a
                      href={whatsappSendHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-semibold text-white shadow-md transition hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </main>
  );
}
