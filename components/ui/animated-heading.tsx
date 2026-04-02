"use client";

import { motion } from "framer-motion";
import type { ElementType } from "react";
import { cn } from "@/lib/cn";
import { fadeInUp, staggerContainer } from "@/lib/motion";

export type AnimatedHeadingProps = {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  titleAs?: ElementType;
  className?: string;
};

export function AnimatedHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  titleAs: TitleTag = "h2",
  className
}: AnimatedHeadingProps) {
  return (
    <motion.div
      variants={staggerContainer(0.09)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow ? (
        <motion.p
          variants={fadeInUp(12)}
          className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent"
        >
          {eyebrow}
        </motion.p>
      ) : null}
      <motion.div variants={fadeInUp(16)}>
        <TitleTag className="text-balance font-display text-3xl leading-tight text-brand-text sm:text-4xl">
          {title}{" "}
          {highlight ? <span className="text-brand-accent">{highlight}</span> : null}
        </TitleTag>
      </motion.div>
      {description ? (
        <motion.p variants={fadeInUp(18)} className="mt-4 text-base text-brand-muted">
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
