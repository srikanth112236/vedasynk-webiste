"use client";

import { useMotionTemplate, useMotionValue, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function SpotlightCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const bg = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, oklch(49% 0.19 258 / 0.08), transparent 70%)`;

  return (
    <div
      className={cn("group relative overflow-hidden", className)}
      onMouseMove={(e) => {
        if (reduce) return;
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
      }}
    >
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: bg }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
