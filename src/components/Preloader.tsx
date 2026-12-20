"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const STORAGE_KEY = "ar_portfolio_preloaded_v2";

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
    const duration = 680;
    let rafId = 0;
    let hideTimer = 0;

    rafId = window.requestAnimationFrame(function tick(now) {
      setVisible(true);
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        hideTimer = window.setTimeout(() => setVisible(false), 90);
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          style={{
            backgroundColor: "var(--page-bg)",
            color: "var(--text-main)",
          }}
          className="pointer-events-none fixed inset-0 z-[150] flex flex-col items-center justify-center px-6"
        >
          <div className="w-full max-w-xs space-y-4 text-center">
            <p
              style={{ color: "var(--accent-1)" }}
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em]"
            >
              ABDUL RAFAY // CS PORTFOLIO
            </p>
            <div className="font-mono text-5xl font-bold tracking-tight sm:text-6xl">
              {String(progress).padStart(3, "0")}
              <span style={{ color: "var(--accent-2)" }}>%</span>
            </div>
            <div
              style={{ backgroundColor: "var(--pill-bg)" }}
              className="h-[3px] w-full overflow-hidden rounded-full"
            >
              <div
                style={{
                  width: `${progress}%`,
                  background:
                    "linear-gradient(90deg, var(--accent-1), var(--accent-2))",
                }}
                className="h-full transition-[width] duration-75"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
