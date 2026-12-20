"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Github,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import { usePortfolioApp } from "@/components/AppShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { SurgeTicketSim } from "@/components/SurgeTicketSim";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack & Concurrency",
  "Systems & Core CS",
];

export default function ProjectsPage() {
  const { professorMode } = usePortfolioApp();
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const visibleProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6">
      <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p
            style={{ color: "var(--accent-1)" }}
            className="font-mono text-xs font-semibold uppercase tracking-[0.22em]"
          >
            02 / PROJECTS
          </p>
          <h1
            style={{ color: "var(--text-main)" }}
            className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl"
          >
            Engineering &amp; Core CS Systems
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          style={{
            backgroundColor: "var(--card-inner)",
            borderColor: "var(--card-border)",
          }}
          className="inline-flex flex-wrap items-center gap-1 rounded-2xl border p-1.5 shadow-sm backdrop-blur-md"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                style={{
                  color: active ? "#FFFFFF" : "var(--text-muted)",
                }}
                className="relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors"
              >
                {active && (
                  <motion.span
                    layoutId="projects-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    style={{
                      background:
                        "linear-gradient(135deg, var(--accent-1), var(--accent-2))",
                    }}
                    className="absolute inset-0 -z-10 rounded-xl shadow-sm"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        layout={!professorMode && !prefersReduced}
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {visibleProjects.map((project) => {
          const isFlagship = Boolean(project.hasConcurrencySim);
          return (
            <motion.div
              key={project.id}
              layout={!professorMode && !prefersReduced}
              className={
                isFlagship ? "md:col-span-2 lg:col-span-2" : "col-span-1"
              }
            >
              <SpotlightCard
                enableTilt={!professorMode && !isFlagship}
                className="h-full"
              >
                <div className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        style={{
                          backgroundColor: "var(--wash-1)",
                          borderColor: "var(--card-border)",
                          color: "var(--accent-1)",
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold"
                      >
                        {isFlagship ? (
                          <Sparkles className="h-3 w-3" />
                        ) : (
                          <Code2 className="h-3 w-3" />
                        )}
                        {project.category}
                      </span>
                      <div
                        style={{ color: "var(--text-subtle)" }}
                        className="flex items-center gap-2 font-mono text-[11px]"
                      >
                        <span>{project.period}</span>
                        {project.status && (
                          <span
                            style={{
                              backgroundColor: "var(--pill-bg)",
                              borderColor: "var(--card-border)",
                              color: "var(--accent-1)",
                            }}
                            className="rounded-md border px-2 py-0.5 text-[10px] font-semibold"
                          >
                            {project.status}
                          </span>
                        )}
                      </div>
                    </div>

                    <h2
                      style={{ color: "var(--text-main)" }}
                      className="mt-4 font-display text-xl font-bold leading-snug"
                    >
                      {project.title}
                    </h2>
                    <p
                      style={{ color: "var(--accent-2)" }}
                      className="mt-1 font-mono text-xs font-medium"
                    >
                      {project.role}
                    </p>
                    <p
                      style={{ color: "var(--text-muted)" }}
                      className="mt-3 text-sm leading-relaxed"
                    >
                      {project.description}
                    </p>

                    {isFlagship && <SurgeTicketSim />}
                  </div>

                  <div
                    style={{ borderColor: "var(--card-border)" }}
                    className="mt-6 border-t pt-4"
                  >
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          style={{
                            backgroundColor: "var(--pill-bg)",
                            borderColor: "var(--card-border)",
                            color: "var(--text-main)",
                          }}
                          className="rounded-md border px-2 py-0.5 font-mono text-[10px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <span
                        style={{ color: "var(--text-subtle)" }}
                        className="font-mono text-[11px]"
                      >
                        {project.metrics}
                      </span>
                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              backgroundColor: "var(--pill-bg)",
                              borderColor: "var(--card-border)",
                              color: "var(--text-main)",
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition hover:opacity-85"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          style={{
                            backgroundColor: "var(--wash-1)",
                            borderColor: "var(--accent-1)",
                            color: "var(--accent-1)",
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition hover:opacity-85"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>Case Study</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </motion.div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: "var(--card-inner)",
                borderColor: "var(--card-border)",
                color: "var(--text-main)",
              }}
              className="w-full max-w-xl rounded-2xl border p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    style={{ color: "var(--accent-1)" }}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    {selectedProject.category} • {selectedProject.period}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold">
                    {selectedProject.title}
                  </h3>
                  <p
                    style={{ color: "var(--accent-2)" }}
                    className="mt-1 font-mono text-xs font-medium"
                  >
                    {selectedProject.role}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  style={{
                    borderColor: "var(--card-border)",
                    color: "var(--text-muted)",
                  }}
                  className="rounded-lg border p-1.5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p
                style={{ color: "var(--text-muted)" }}
                className="mt-4 text-sm leading-relaxed"
              >
                {selectedProject.description}
              </p>

              <div
                style={{
                  backgroundColor: "var(--pill-bg)",
                  borderColor: "var(--card-border)",
                }}
                className="mt-5 rounded-xl border p-4"
              >
                <p
                  style={{ color: "var(--accent-1)" }}
                  className="font-mono text-[11px] font-semibold uppercase tracking-wider"
                >
                  Engineering Highlights
                </p>
                <ul
                  style={{ color: "var(--text-muted)" }}
                  className="mt-2.5 space-y-2 text-sm"
                >
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--accent-1)" }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      backgroundColor: "var(--pill-bg)",
                      borderColor: "var(--card-border)",
                    }}
                    className="rounded-md border px-2.5 py-1 font-mono text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div
                style={{ borderColor: "var(--card-border)" }}
                className="mt-6 flex items-center justify-end gap-3 border-t pt-4"
              >
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: "var(--wash-1)",
                      borderColor: "var(--accent-1)",
                      color: "var(--accent-1)",
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold"
                  >
                    <Github className="h-3.5 w-3.5" />
                    View Repository
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  style={{
                    backgroundColor: "var(--pill-bg)",
                    borderColor: "var(--card-border)",
                  }}
                  className="rounded-xl border px-4 py-2 text-xs font-medium"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
