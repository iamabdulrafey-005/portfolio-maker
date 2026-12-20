"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePortfolioApp } from "@/components/AppShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { SKILL_GROUPS } from "@/data/portfolio";

export default function SkillsPage() {
  const { professorMode } = usePortfolioApp();
  const prefersReduced = useReducedMotion();
  const [activeGroupId, setActiveGroupId] = useState(SKILL_GROUPS[0].id);

  const currentGroup =
    SKILL_GROUPS.find((g) => g.id === activeGroupId) ?? SKILL_GROUPS[0];

  return (
    <main className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6">
      <header className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
          03 / SKILLS
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
          Technical Arsenal &amp; CS Fundamentals
        </h1>
      </header>

      {/* Interactive Category Tabs */}
      <div
        role="tablist"
        aria-label="Skill categories"
        className="mb-8 inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.08] bg-[rgba(13,16,24,0.8)] p-1.5 backdrop-blur-md"
      >
        {SKILL_GROUPS.map((group) => {
          const active = group.id === activeGroupId;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveGroupId(group.id)}
              className={`relative rounded-xl px-4 py-2 text-xs font-medium transition-colors ${
                active ? "text-white" : "text-[#94A3B8] hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="skills-tab-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-indigo-500/35 to-cyan-500/30 ring-1 ring-cyan-400/45"
                />
              )}
              {group.label}
            </button>
          );
        })}
      </div>

      {/* Animated Glowing Proficiency Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {currentGroup.skills.map((skill, idx) => (
          <SpotlightCard
            key={`${currentGroup.id}-${skill.name}`}
            enableTilt={!professorMode}
          >
            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                  {skill.name}
                </h2>
                <span className="font-mono text-xs font-semibold text-cyan-300">
                  {skill.level}%
                </span>
              </div>
              <p className="mt-1 text-xs text-[#94A3B8]">{skill.note}</p>

              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/[0.07]">
                <motion.div
                  initial={prefersReduced ? false : { width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 shadow-[0_0_14px_rgba(34,211,238,0.5)]"
                />
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </main>
  );
}
