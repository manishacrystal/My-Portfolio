"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.2 });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 top-0 z-[80] h-1 origin-left bg-[linear-gradient(90deg,var(--accent),var(--accent-2),var(--accent-3))]"
      style={{ scaleX, width: "100%" }}
    />
  );
}
