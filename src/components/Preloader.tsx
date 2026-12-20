"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const STORAGE_KEY = "ar_portfolio_preloaded_v1";

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") {
        return;
      }
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      return;
    }

    const startTime = performance.now();
    const duration = 780;
    let rafId = 0;

    // Defer initial reveal into animation frame to avoid synchronous effect setState
    rafId = window.requestAnimationFrame(function tick(now) {
      setVisible(true);
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setVisible(false), 120);
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-[#05060A] px-6"
        >
          <div className="w-full max-w-xs space-y-4 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-cyan-300">
              ABDUL RAFAY // CS PORTFOLIO
            </p>
            <div className="font-mono text-5xl font-bold tracking-tight text-[#F8FAFC] sm:text-6xl">
              {String(progress).padStart(3, "0")}
              <span className="text-indigo-400">%</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 transition-[width] duration-75"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
