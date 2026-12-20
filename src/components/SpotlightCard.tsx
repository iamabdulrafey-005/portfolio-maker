"use client";

import React, { useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className = "",
  enableTilt = true,
  spotlightColor = "rgba(99, 102, 241, 0.22)",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty("--spotlight-x", `${x}px`);
    el.style.setProperty("--spotlight-y", `${y}px`);
    el.style.setProperty("--spotlight-opacity", "1");

    if (
      enableTilt &&
      !prefersReduced &&
      typeof window !== "undefined" &&
      !window.matchMedia("(pointer: coarse)").matches
    ) {
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 3.5;
      const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * 3.5;
      el.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`;
    }
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--spotlight-opacity", "0");
    el.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0)";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        {
          "--spotlight-x": "50%",
          "--spotlight-y": "50%",
          "--spotlight-opacity": "0",
          "--spotlight-color": spotlightColor,
        } as React.CSSProperties
      }
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[rgba(15,18,25,0.72)] backdrop-blur-xl transition-[transform,border-color] duration-300 ease-out will-change-transform hover:border-white/[0.16] ${className}`}
    >
      {/* Mouse-tracking spotlight radial border & ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: "var(--spotlight-opacity)",
          background:
            "radial-gradient(420px circle at var(--spotlight-x) var(--spotlight-y), var(--spotlight-color), rgba(34, 211, 238, 0.12) 38%, transparent 72%)",
        }}
      />
      {/* Inner mask to preserve crisp frosted surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1px] rounded-[15px] bg-[#0B0E14]/90"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
