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
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 print:hidden">
        <div className="flex items-center gap-2.5">
          <GraduationCap className="h-4 w-4 text-emerald-300" />
          <span className="text-xs font-medium text-emerald-100">
            Professor Mode — High-contrast, distraction-free Academic CV view.
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 font-mono text-[11px] text-[#E2E8F0] hover:border-white/30"
          >
            <Printer className="h-3.5 w-3.5" />
            Print
          </button>
          <button
            type="button"
            onClick={onSwitchToShowcase}
            className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/40 bg-indigo-500/20 px-3 py-1.5 font-mono text-[11px] text-indigo-100 hover:bg-indigo-500/30"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
            Showcase Mode
          </button>
        </div>
      </div>

      <article className="space-y-9 rounded-2xl border border-white/[0.1] bg-[#0B0E16] p-6 sm:p-10">
        <header className="border-b border-white/[0.1] pb-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                {PROFILE.name}
              </h1>
              <p className="mt-1.5 text-sm font-medium text-cyan-300">
                {PROFILE.headlineRole}
              </p>
              <p className="mt-1 font-mono text-xs text-[#94A3B8]">
                {PROFILE.location} • {PROFILE.availabilityBadge}
              </p>
            </div>

            <a
              href={PROFILE.contact.cvPath}
              download="Abdul_Rafay_CV.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-100 hover:bg-cyan-500/25 print:hidden"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF CV
            </a>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#CBD5E1]">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 hover:text-cyan-300"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-cyan-300" />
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
              className="inline-flex items-center gap-1 text-indigo-300 hover:underline"
            >
              GitHub <ExternalLink className="h-3 w-3" />
            </a>
            <span>•</span>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-indigo-300 hover:underline"
            >
              LinkedIn <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </header>

        <section>
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
            Academic Profile
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
            {PROFILE.bio}
          </p>
        </section>

        <section>
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
            Education
          </h2>
          <div className="mt-3 space-y-3">
            {EDUCATIONS.map((edu) => (
              <div
                key={edu.id}
                className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#F8FAFC]">
                    {edu.degree} —{" "}
                    <span className="font-normal text-[#CBD5E1]">
                      {edu.institution}, {edu.location}
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-cyan-300">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-emerald-300">
                  {edu.status}
                </p>
                <p className="mt-2 text-xs text-[#94A3B8]">
                  Coursework: {edu.coursework.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
            Experience
          </h2>
          <div className="mt-3 space-y-3">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#F8FAFC]">
                    {exp.role} —{" "}
                    <span className="font-normal text-[#CBD5E1]">
                      {exp.organization}
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-cyan-300">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-2 space-y-1 text-xs leading-relaxed text-[#94A3B8]">
                  {exp.bullets.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
            Engineering & CS Projects
          </h2>
          <div className="mt-3 space-y-3">
            {PROJECTS.map((proj) => (
              <div
                key={proj.id}
                className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#F8FAFC]">
                    {proj.title}
                  </h3>
                  <span className="font-mono text-xs text-cyan-300">
                    {proj.role} • {proj.period}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                  {proj.description}
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[11px] text-[#94A3B8]">
                    Stack: {proj.stack.join(", ")}
                  </p>
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-indigo-300 hover:underline"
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
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
            Verified Certifications (Google via Coursera — Oct 2026)
          </h2>
          <div className="mt-3 space-y-2">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-2.5"
              >
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-emerald-300" />
                  <span className="text-xs font-semibold text-[#F8FAFC]">
                    {cert.title}
                  </span>
                </div>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-300 hover:underline"
                >
                  Verify {cert.verifyId} <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
            Technical Skills
          </h2>
          <div className="mt-3 space-y-2 text-xs">
            {SKILL_GROUPS.map((grp) => (
              <p key={grp.id}>
                <span className="font-semibold text-[#F8FAFC]">
                  {grp.label}:{" "}
                </span>
                <span className="text-[#94A3B8]">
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
