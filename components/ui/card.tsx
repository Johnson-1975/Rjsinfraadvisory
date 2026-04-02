"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { motionTransition } from "@/lib/motion";

type CardVariant = "service" | "testimonial";

type BaseCardProps = {
  title: string;
  description: string;
  eyebrow?: string;
  className?: string;
  footer?: ReactNode;
  icon?: ReactNode;
  author?: string;
  role?: string;
};

type ServiceCardProps = BaseCardProps & {
  variant?: "service";
};

type TestimonialCardProps = BaseCardProps & {
  variant: "testimonial";
  author: string;
  role?: string;
};

export type CardProps = ServiceCardProps | TestimonialCardProps;

const baseClass =
  "group relative overflow-hidden rounded-2xl border border-brand-line bg-brand-surface p-6 shadow-panel transition duration-300 ease-premium";

const variants: Record<CardVariant, string> = {
  service: "hover:border-brand-accent/65 hover:shadow-glow",
  testimonial: "hover:border-brand-cyan/65 hover:shadow-panel"
};

export function Card({
  title,
  description,
  variant = "service",
  eyebrow,
  author,
  role,
  className,
  footer,
  icon
}: CardProps) {
  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.01 }}
      transition={motionTransition.quick}
      className={cn(baseClass, variants[variant], className)}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,255,156,0.12),transparent_24%)] opacity-70 transition duration-500 group-hover:opacity-100" />
      {variant === "service" ? (
        <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-brand-accent/20 blur-2xl" />
      ) : null}
      {variant === "testimonial" ? (
        <div className="absolute -left-10 bottom-0 h-24 w-24 rounded-full bg-brand-cyan/15 blur-2xl" />
      ) : null}
      {eyebrow ? (
        <p className="relative mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
          {eyebrow}
        </p>
      ) : null}
      <div className="relative flex items-start gap-3">
        {icon ? (
          <span className="mt-1 inline-flex rounded-full border border-brand-line bg-brand-canvas p-2 text-brand-accent">
            {icon}
          </span>
        ) : null}
        <h3 className="font-display text-xl text-brand-text">{title}</h3>
      </div>
      <p className="relative mt-3 text-sm leading-relaxed text-brand-muted">{description}</p>
      {variant === "testimonial" ? (
        <div className="relative mt-5 border-t border-brand-line pt-4">
          <p className="text-sm font-semibold text-brand-text">{author}</p>
          {role ? <p className="text-xs text-brand-muted">{role}</p> : null}
        </div>
      ) : null}
      {footer ? <div className="relative mt-4">{footer}</div> : null}
    </motion.article>
  );
}
