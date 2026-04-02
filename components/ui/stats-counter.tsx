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
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={motionTransition.base}
      className={cn(
        "group relative flex flex-col items-center justify-center rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center transition-all duration-500 hover:shadow-glow",
        className
      )}
    >
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20 transition-opacity duration-500 group-hover:opacity-40">
        <svg className="h-32 w-32 -rotate-90 transform" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="2"
            className="text-brand-line/30"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="283"
            initial={{ strokeDashoffset: 283 }}
            whileInView={{ strokeDashoffset: 70 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
            className={cn(toneClasses[tone])}
          />
        </svg>
      </div>

      <div className="relative z-10">
        <p className={cn("font-display text-5xl font-bold tracking-tighter", toneClasses[tone])}>
          {prefix}
          <AnimatedCounter value={value} suffix={suffix} />
        </p>
        <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.25em] text-brand-accent brightness-110">
          {label}
        </p>
        {description ? <p className="mt-3 text-sm leading-relaxed text-brand-muted line-clamp-2">{description}</p> : null}
      </div>
      
      <div className="neon-edge-glow opacity-40 group-hover:opacity-100 transition-opacity" />
    </motion.article>
  );
}
