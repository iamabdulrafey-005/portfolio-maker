"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

interface CustomCursorProps {
  disabled?: boolean;
}

const FINE_POINTER_QUERY = "(pointer: fine) and (min-width: 1024px)";

function subscribeFinePointer(callback: () => void) {
  const mq = window.matchMedia(FINE_POINTER_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getFinePointerServerSnapshot() {
  return false;
}

export function CustomCursor({ disabled = false }: CustomCursorProps) {
  const prefersReduced = useReducedMotion();
  const isFineDesktop = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot
  );
  const enabled = !disabled && !prefersReduced && isFineDesktop;

  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 450, damping: 32, mass: 0.35 });
  const springY = useSpring(cursorY, { stiffness: 450, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, [role="button"], [data-cursor="interactive"]'
      );
      setIsHovering(Boolean(interactive));
    };

    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled, isVisible, cursorX, cursorY]);

  if (!enabled || !isVisible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: isHovering ? 42 : 18,
        height: isHovering ? 42 : 18,
        borderColor: isHovering
          ? "rgba(34, 211, 238, 0.7)"
          : "rgba(99, 102, 241, 0.55)",
        backgroundColor: isHovering
          ? "rgba(34, 211, 238, 0.08)"
          : "rgba(99, 102, 241, 0.06)",
      }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      className="pointer-events-none fixed left-0 top-0 z-[90] rounded-full border backdrop-blur-[1px]"
    />
  );
}
