"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { sectionReveal } from "@/lib/motion";

type SectionTone = "base" | "canvas";
type SectionPadding = "md" | "lg" | "xl";
type SectionWidth = "screen" | "7xl" | "6xl" | "5xl";

export type SectionWrapperProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  tone?: SectionTone;
  padding?: SectionPadding;
  maxWidth?: SectionWidth;
};

const toneClasses: Record<SectionTone, string> = {
  base: "bg-transparent",
  canvas: "bg-brand-canvas/50"
};

const paddingClasses: Record<SectionPadding, string> = {
  md: "py-14 sm:py-16",
  lg: "py-18 sm:py-22",
  xl: "py-22 sm:py-30"
};

const widthClasses: Record<SectionWidth, string> = {
  screen: "max-w-none",
  "7xl": "max-w-7xl",
  "6xl": "max-w-6xl",
  "5xl": "max-w-5xl"
};

export function SectionWrapper({
  id,
  children,
  className,
  contentClassName,
  tone = "base",
  padding = "lg",
  maxWidth = "7xl"
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      variants={sectionReveal()}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      className={cn(
        "relative",
        paddingClasses[padding],
        toneClasses[tone],
        className
      )}
    >
      {/* Section radial glow behind content */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-accent/[0.03] blur-[120px] pointer-events-none" />

      <div
        className={cn(
          "mx-auto w-full px-5 sm:px-8 lg:px-10",
          widthClasses[maxWidth],
          contentClassName
        )}
      >
        {children}
      </div>
    </motion.section>
  );
}
