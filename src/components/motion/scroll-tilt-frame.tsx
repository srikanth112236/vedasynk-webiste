"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export function ScrollTiltFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [12, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.35], [0.72, 1]);

  return (
    <div ref={ref} className={className} style={reduce ? undefined : { perspective: "1100px" }}>
      <motion.div
        style={
          reduce
            ? undefined
            : {
                rotateX,
                scale,
                opacity,
                transformOrigin: "center bottom",
              }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}
