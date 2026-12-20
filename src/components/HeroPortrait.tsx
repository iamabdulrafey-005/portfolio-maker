"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Database, Layers, Terminal } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const ORBIT_PILLS = [
  {
    label: "Next.js",
    icon: Layers,
    pos: "top-2 -left-2 sm:-left-6",
    delay: 0,
  },
  {
    label: "PostgreSQL",
    icon: Database,
    pos: "top-14 -right-3 sm:-right-8",
    delay: 0.7,
  },
  {
    label: "AI & LLMs",
    icon: Cpu,
    pos: "bottom-14 -left-3 sm:-left-7",
    delay: 1.3,
  },
  {
    label: "C++ / Java",
    icon: Terminal,
    pos: "bottom-2 -right-1 sm:-right-5",
    delay: 1.9,
  },
];

export function HeroPortrait({
  professorMode = false,
  compact = false,
}: {
  professorMode?: boolean;
  compact?: boolean;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (professorMode || prefersReduced || !frameRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    frameRef.current.style.transform = `perspective(900px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`;
  };

  const handleMouseLeave = () => {
    if (!frameRef.current) return;
    frameRef.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  const sizeClass = compact
    ? "h-52 w-52 sm:h-60 sm:w-60"
    : "h-64 w-64 sm:h-80 sm:w-80";

  return (
    <div className="relative mx-auto flex items-center justify-center py-6">
      {/* Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full blur-3xl sm:h-96 sm:w-96"
        style={{
          background:
            "radial-gradient(circle, var(--wash-1) 0%, var(--wash-2) 55%, transparent 75%)",
        }}
      />

      {/* 3D Tilt Circular Frame */}
      <div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative ${sizeClass} transition-transform duration-300 ease-out will-change-transform`}
      >
        {/* Dashed Rotating Orbital Ring (matches reference) */}
        <div
          aria-hidden="true"
          className="animate-orbit-slow pointer-events-none absolute -inset-4 rounded-full border-[1.5px] border-dashed opacity-70"
          style={{ borderColor: "var(--accent-1)" }}
        />

        {/* Crisp Gradient Circle Rim */}
        <div
          aria-hidden="true"
          className="absolute -inset-[3px] rounded-full opacity-90"
          style={{
            background:
              "linear-gradient(135deg, var(--accent-1), var(--accent-2))",
          }}
        />

        {/* Inner Circular Headshot */}
        <div
          className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border-2"
          style={{
            borderColor: "var(--page-bg)",
            backgroundColor: "#24272b",
          }}
        >
          {!imgFailed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={PROFILE.contact.avatarPath}
              alt="Abdul Rafay portrait"
              onError={() => setImgFailed(true)}
              className="h-full w-full scale-[1.09] object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <div
                className="flex h-20 w-20 items-center justify-center rounded-full border font-display text-3xl font-bold text-white"
                style={{ borderColor: "var(--accent-1)" }}
              >
                AR
              </div>
              <p className="mt-3 font-mono text-xs font-semibold tracking-widest text-white">
                ABDUL RAFAY
              </p>
            </div>
          )}
        </div>

        {/* 4 Orbiting Floating Tech Pills */}
        {!compact &&
          ORBIT_PILLS.map((pill) => {
            const Icon = pill.icon;
            return (
              <motion.div
                key={pill.label}
                animate={
                  prefersReduced || professorMode
                    ? undefined
                    : { y: [0, -7, 0] }
                }
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: pill.delay,
                }}
                style={{
                  backgroundColor: "var(--card-inner)",
                  borderColor: "var(--card-border)",
                  color: "var(--text-main)",
                }}
                className={`absolute ${pill.pos} z-20 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold shadow-lg backdrop-blur-xl`}
              >
                <Icon
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--accent-1)" }}
                />
                <span>{pill.label}</span>
              </motion.div>
            );
          })}
      </div>
    </div>
  );
}
