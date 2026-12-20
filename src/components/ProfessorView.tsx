"use client";

import { useState } from "react";
import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Printer,
  Sparkles,
} from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATIONS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";

interface ProfessorViewProps {
  onSwitchToShowcase: () => void;
  onToast: (msg: string) => void;
}

export function ProfessorView({
  onSwitchToShowcase,
  onToast,
}: ProfessorViewProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      onToast(`Copied ${PROFILE.contact.email}`);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      onToast(PROFILE.contact.email);
    }
  };

  return (
    <main className="relative z-10 mx-auto max-w-4xl px-4 pt-28 pb-20 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 print:hidden">
        <div className="flex items-center gap-2.5">
          <GraduationCap className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
          <span
            style={{ color: "var(--text-main)" }}
            className="text-xs font-medium"
          >
            Professor Mode — High-contrast, distraction-free Academic CV view.
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            style={{
              backgroundColor: "var(--card-inner)",
              borderColor: "var(--card-border)",
              color: "var(--text-main)",
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[11px]"
          >
            <Printer className="h-3.5 w-3.5" />
            Print
          </button>
          <button
            type="button"
            onClick={onSwitchToShowcase}
            style={{
              background:
                "linear-gradient(135deg, var(--accent-1), var(--accent-2))",
            }}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[11px] font-semibold text-white"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Showcase Mode
          </button>
        </div>
      </div>

      <article
        style={{
          backgroundColor: "var(--card-inner)",
          borderColor: "var(--card-border)",
          color: "var(--text-main)",
        }}
        className="space-y-9 rounded-2xl border p-6 shadow-md sm:p-10"
      >
        <header
          style={{ borderColor: "var(--card-border)" }}
          className="border-b pb-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {PROFILE.name}
              </h1>
              <p
                style={{ color: "var(--accent-1)" }}
                className="mt-1.5 text-sm font-semibold"
              >
                {PROFILE.headlineRole}
              </p>
              <p
                style={{ color: "var(--text-muted)" }}
                className="mt-1 font-mono text-xs"
              >
                {PROFILE.location} • {PROFILE.availabilityBadge}
              </p>
            </div>

            <a
              href={PROFILE.contact.cvPath}
              download="Abdul_Rafay_CV.pdf"
              style={{
                background:
                  "linear-gradient(135deg, var(--accent-1), var(--accent-2))",
              }}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-sm print:hidden"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF CV
            </a>
          </div>

          <div
            style={{ color: "var(--text-muted)" }}
            className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs"
          >
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 hover:opacity-80"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--accent-1)" }}
                />
              )}
              {PROFILE.contact.email}
            </button>
            <span>•</span>
            <span>{PROFILE.contact.universityEmail}</span>
            <span>•</span>
            <span>{PROFILE.contact.phone}</span>
            <span>•</span>
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--accent-1)" }}
              className="inline-flex items-center gap-1 hover:underline"
            >
              GitHub <ExternalLink className="h-3 w-3" />
            </a>
            <span>•</span>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--accent-1)" }}
              className="inline-flex items-center gap-1 hover:underline"
            >
              LinkedIn <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </header>

        <section>
          <h2
            style={{ color: "var(--accent-1)" }}
            className="font-mono text-xs font-bold uppercase tracking-widest"
          >
            Academic Profile
          </h2>
          <p
            style={{ color: "var(--text-muted)" }}
            className="mt-2.5 text-sm leading-relaxed"
          >
            {PROFILE.bio}
          </p>
        </section>

        <section>
          <h2
            style={{ color: "var(--accent-1)" }}
            className="font-mono text-xs font-bold uppercase tracking-widest"
          >
            Education
          </h2>
          <div className="mt-3 space-y-3">
            {EDUCATIONS.map((edu) => (
              <div
                key={edu.id}
                style={{
                  backgroundColor: "var(--pill-bg)",
                  borderColor: "var(--card-border)",
                }}
                className="rounded-xl border p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold">
                    {edu.degree} —{" "}
                    <span
                      style={{ color: "var(--text-muted)" }}
                      className="font-normal"
                    >
                      {edu.institution}, {edu.location}
                    </span>
                  </h3>
                  <span
                    style={{ color: "var(--accent-2)" }}
                    className="font-mono text-xs font-semibold"
                  >
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-300">
                  {edu.status}
                </p>
                <p
                  style={{ color: "var(--text-muted)" }}
                  className="mt-2 text-xs"
                >
                  Coursework: {edu.coursework.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2
            style={{ color: "var(--accent-1)" }}
            className="font-mono text-xs font-bold uppercase tracking-widest"
          >
            Experience
          </h2>
          <div className="mt-3 space-y-3">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                style={{
                  backgroundColor: "var(--pill-bg)",
                  borderColor: "var(--card-border)",
                }}
                className="rounded-xl border p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold">
                    {exp.role} —{" "}
                    <span
                      style={{ color: "var(--text-muted)" }}
                      className="font-normal"
                    >
                      {exp.organization}
                    </span>
                  </h3>
                  <span
                    style={{ color: "var(--accent-2)" }}
                    className="font-mono text-xs font-semibold"
                  >
                    {exp.period}
                  </span>
                </div>
                <ul
                  style={{ color: "var(--text-muted)" }}
                  className="mt-2 space-y-1 text-xs leading-relaxed"
                >
                  {exp.bullets.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2
            style={{ color: "var(--accent-1)" }}
            className="font-mono text-xs font-bold uppercase tracking-widest"
          >
            Engineering &amp; CS Projects
          </h2>
          <div className="mt-3 space-y-3">
            {PROJECTS.map((proj) => (
              <div
                key={proj.id}
                style={{
                  backgroundColor: "var(--pill-bg)",
                  borderColor: "var(--card-border)",
                }}
                className="rounded-xl border p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold">{proj.title}</h3>
                  <span
                    style={{ color: "var(--accent-2)" }}
                    className="font-mono text-xs font-semibold"
                  >
                    {proj.role} • {proj.period}
                  </span>
                </div>
                <p
                  style={{ color: "var(--text-muted)" }}
                  className="mt-1.5 text-xs leading-relaxed"
                >
                  {proj.description}
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <p
                    style={{ color: "var(--text-subtle)" }}
                    className="font-mono text-[11px]"
                  >
                    Stack: {proj.stack.join(", ")}
                  </p>
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--accent-1)" }}
                      className="inline-flex items-center gap-1 font-mono text-[11px] hover:underline"
                    >
                      GitHub Repo <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2
            style={{ color: "var(--accent-1)" }}
            className="font-mono text-xs font-bold uppercase tracking-widest"
          >
            Verified Certifications (Google via Coursera — Oct 2026)
          </h2>
          <div className="mt-3 space-y-2">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                style={{
                  backgroundColor: "var(--pill-bg)",
                  borderColor: "var(--card-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-2.5"
              >
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-emerald-500" />
                  <span className="text-xs font-semibold">{cert.title}</span>
                </div>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--accent-1)" }}
                  className="inline-flex items-center gap-1 font-mono text-[11px] hover:underline"
                >
                  Verify {cert.verifyId} <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2
            style={{ color: "var(--accent-1)" }}
            className="font-mono text-xs font-bold uppercase tracking-widest"
          >
            Technical Skills
          </h2>
          <div className="mt-3 space-y-2 text-xs">
            {SKILL_GROUPS.map((grp) => (
              <p key={grp.id}>
                <span className="font-semibold">{grp.label}: </span>
                <span style={{ color: "var(--text-muted)" }}>
                  {grp.skills.map((s) => s.name).join(", ")}
                </span>
              </p>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
