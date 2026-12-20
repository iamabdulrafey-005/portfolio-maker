"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function TypewriterRole({ roles }: { roles: readonly string[] }) {
  const prefersReduced = useReducedMotion();
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const current = roles[roleIdx];

    const delay = deleting
      ? 28
      : charIdx === current.length
      ? 1650
      : 52;

    const timer = window.setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1);
      } else {
        setDeleting(false);
        setRoleIdx((r) => (r + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIdx, deleting, roleIdx, roles, prefersReduced]);

  const text = prefersReduced ? roles[0] : roles[roleIdx].slice(0, charIdx);

  return (
    <span
      style={{ color: "var(--accent-1)" }}
      className="inline-flex items-center font-mono text-sm font-semibold sm:text-base"
    >
      <span>{text}</span>
      <span
        aria-hidden="true"
        style={{ backgroundColor: "var(--accent-1)" }}
        className="ml-1 inline-block h-4 w-[2px] animate-pulse"
      />
    </span>
  );
}
