"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/site";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { StatsCounter } from "@/components/ui/stats-counter";

const parent = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.11
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }
};

export function StatsSection() {
  return (
    <SectionWrapper>
      <div className="panel relative overflow-hidden px-6 py-10 sm:px-10 sm:py-14">
        <div className="absolute left-1/2 top-0 h-24 w-64 -translate-x-1/2 rounded-full bg-brand-accent/15 blur-3xl" />

        <motion.div
          className="grid gap-6 sm:grid-cols-3"
          variants={parent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={item}>
              <StatsCounter
                label={stat.label}
                value={stat.numeric}
                suffix={stat.suffix}
                description={stat.description}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
