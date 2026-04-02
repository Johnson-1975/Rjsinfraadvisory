"use client";

import { motion } from "framer-motion";
import type { ElementType } from "react";
import { cn } from "@/lib/cn";
import { fadeInUp, staggerContainer, easeSmooth } from "@/lib/motion";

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
      variants={staggerContainer(0.12, 0.05)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow ? (
        <motion.p
          variants={fadeInUp(16)}
          className="neon-pill mb-5"
        >
          {eyebrow}
        </motion.p>
      ) : null}
      <motion.div variants={fadeInUp(24)}>
        <TitleTag className="text-balance text-4xl font-bold leading-[0.95] tracking-tighter text-brand-text sm:text-5xl">
          {title}{" "}
          {highlight ? (
            <span className="text-brand-accent brightness-110 drop-shadow-[0_0_12px_rgba(220,255,79,0.25)]">
              {highlight}
            </span>
          ) : null}
        </TitleTag>
      </motion.div>
      {description ? (
        <motion.p
          variants={fadeInUp(28)}
          className="mt-5 text-lg leading-relaxed text-brand-muted font-medium"
        >
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
