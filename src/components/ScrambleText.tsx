"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*";

export function ScrambleText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (prefersReduced) return;

    let frame = 0;
    const totalFrames = 22;
    const interval = window.setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const resolvedCount = Math.floor(progress * text.length);

      const scrambled = text
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < resolvedCount) return ch;
          return GLYPHS[(idx * 7 + frame * 3) % GLYPHS.length];
        })
        .join("");

      setDisplay(scrambled);

      if (frame >= totalFrames) {
        window.clearInterval(interval);
        setDisplay(text);
      }
    }, 34);

    return () => window.clearInterval(interval);
  }, [text, prefersReduced]);

  return <span className={className}>{display}</span>;
}
