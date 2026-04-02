"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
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
  tilt?: boolean;
};

type ServiceCardProps = BaseCardProps & {
  variant?: "service";
};

type TestimonialCardProps = BaseCardProps & {
  variant: "testimonial";
  author?: string;
  role?: string;
};

export type CardProps = ServiceCardProps | TestimonialCardProps;

export function Card({
  title,
  description,
  variant = "service",
  eyebrow,
  author,
  role,
  className,
  footer,
  icon,
  tilt = true
}: CardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const mouseXSpring = useSpring(x, { stiffness: 180, damping: 20, mass: 0.5 });
  const mouseYSpring = useSpring(y, { stiffness: 180, damping: 20, mass: 0.5 });
  const glowXSpring = useSpring(glowX, { stiffness: 220, damping: 24, mass: 0.45 });
  const glowYSpring = useSpring(glowY, { stiffness: 220, damping: 24, mass: 0.45 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);
  const glowLeft = useTransform(glowXSpring, (value) => `${value}%`);
  const glowTop = useTransform(glowYSpring, (value) => `${value}%`);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current || !tilt) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
    glowX.set((mouseX / width) * 100);
    glowY.set((mouseY / height) * 100);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <motion.article
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: tilt ? rotateX : 0,
        rotateY: tilt ? rotateY : 0,
        transformStyle: "preserve-3d"
      }}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={motionTransition.quick}
      className={cn(
        "group glass-panel flex flex-col p-8 transition-shadow duration-700 hover:shadow-glow",
        className
      )}
    >
      <div className="neon-edge-glow opacity-60 transition-opacity duration-700 group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-[1px] rounded-[inherit] bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent_24%,transparent)] opacity-60" />

      <div
        className="relative z-10 flex h-full flex-col"
        style={{ transform: "translateZ(30px)" }}
      >
        {eyebrow ? (
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-brand-accent brightness-110">
            {eyebrow}
          </p>
        ) : null}

        <div className="flex items-start gap-4">
          {icon ? (
            <span className="inline-flex flex-shrink-0 rounded-2xl border border-white/10 bg-white/5 p-3 text-brand-accent shadow-neon-sm">
              {icon}
            </span>
          ) : null}
          <h3 className="text-2xl font-bold leading-tight text-brand-text transition-colors duration-300 group-hover:text-brand-accent">
            {title}
          </h3>
        </div>

        <p className="mt-5 line-clamp-4 text-sm leading-relaxed text-brand-muted">
          {description}
        </p>

        <div className="mt-auto pt-8">
          {variant === "testimonial" ? (
            <div className="border-t border-white/10 pt-4">
              <p className="text-base font-bold text-brand-text">{author}</p>
              {role ? <p className="mt-1 text-xs text-brand-muted">{role}</p> : null}
            </div>
          ) : null}
          {footer ? <div className="relative line-clamp-1">{footer}</div> : null}
        </div>
      </div>

      <motion.div
        className="pointer-events-none absolute z-0 h-56 w-56 rounded-full blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          left: glowLeft,
          top: glowTop,
          x: "-50%",
          y: "-50%",
          background:
            "radial-gradient(circle, rgba(220, 255, 79, 0.14), rgba(56, 215, 232, 0.08) 46%, transparent 72%)"
        }}
      />
    </motion.article>
  );
}
