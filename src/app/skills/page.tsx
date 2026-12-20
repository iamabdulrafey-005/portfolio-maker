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
        <p
          style={{ color: "var(--accent-1)" }}
          className="font-mono text-xs font-semibold uppercase tracking-[0.22em]"
        >
          03 / SKILLS
        </p>
        <h1
          style={{ color: "var(--text-main)" }}
          className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl"
        >
          Technical Arsenal &amp; CS Fundamentals
        </h1>
      </header>

      <div
        role="tablist"
        aria-label="Skill categories"
        style={{
          backgroundColor: "var(--card-inner)",
          borderColor: "var(--card-border)",
        }}
        className="mb-8 inline-flex flex-wrap gap-1.5 rounded-2xl border p-1.5 shadow-sm backdrop-blur-md"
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
              style={{
                color: active ? "#FFFFFF" : "var(--text-muted)",
              }}
              className="relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors"
            >
              {active && (
                <motion.span
                  layoutId="skills-tab-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  style={{
                    background:
                      "linear-gradient(135deg, var(--accent-1), var(--accent-2))",
                  }}
                  className="absolute inset-0 -z-10 rounded-xl shadow-sm"
                />
              )}
              {group.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {currentGroup.skills.map((skill, idx) => (
          <SpotlightCard
            key={`${currentGroup.id}-${skill.name}`}
            enableTilt={!professorMode}
          >
            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h2
                  style={{ color: "var(--text-main)" }}
                  className="font-display text-lg font-bold"
                >
                  {skill.name}
                </h2>
                <span
                  style={{ color: "var(--accent-1)" }}
                  className="font-mono text-xs font-bold"
                >
                  {skill.level}%
                </span>
              </div>
              <p
                style={{ color: "var(--text-muted)" }}
                className="mt-1 text-xs"
              >
                {skill.note}
              </p>

              <div
                style={{ backgroundColor: "var(--pill-bg)" }}
                className="mt-4 h-2 w-full overflow-hidden rounded-full"
              >
                <motion.div
                  initial={prefersReduced ? false : { width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    background:
                      "linear-gradient(90deg, var(--accent-1), var(--accent-2))",
                  }}
                  className="h-full rounded-full"
                />
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </main>
  );
}
