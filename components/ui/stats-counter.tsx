"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { cn } from "@/lib/cn";
import { motionTransition } from "@/lib/motion";

export type StatsCounterProps = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  description?: string;
  tone?: "accent" | "neutral";
  className?: string;
};

const toneClasses = {
  accent: "text-brand-accent",
  neutral: "text-brand-text"
} as const;

export function StatsCounter({
  label,
  value,
  prefix = "",
  suffix = "",
  description,
  tone = "accent",
  className
}: StatsCounterProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={motionTransition.base}
      whileHover={{ y: -3 }}
      className={cn(
        "rounded-2xl border border-brand-line bg-brand-canvas p-6 text-center transition duration-300 ease-premium hover:border-brand-accent/65 hover:shadow-glow",
        className
      )}
    >
      <p className={cn("font-display text-4xl sm:text-5xl", toneClasses[tone])}>
        {prefix}
        <AnimatedCounter value={value} suffix={suffix} />
      </p>
      <p className="mt-3 text-xs uppercase tracking-[0.18em] text-brand-muted">{label}</p>
      {description ? <p className="mt-2 text-sm text-brand-muted">{description}</p> : null}
    </motion.article>
  );
}
