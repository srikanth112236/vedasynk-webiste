"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-16 z-50 h-[2px] origin-left bg-gradient-to-r from-accent via-accent to-[#0d9488] motion-reduce:hidden md:top-[4.25rem]"
    />
  );
}
