"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { easeSmooth } from "@/lib/motion";

type AnimatedRevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  once?: boolean;
};

export function AnimatedReveal({
  children,
  delay = 0,
  className = "",
  once = true
}: AnimatedRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40, scale: 0.95, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once, amount: 0.15 }}
      transition={{ duration: 0.75, delay, ease: easeSmooth }}
    >
      {children}
    </motion.div>
  );
}
