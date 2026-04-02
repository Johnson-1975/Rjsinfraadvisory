"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/cn";

type ParallaxImageCardProps = {
  src: string;
  alt: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
  imageClassName?: string;
};

export function ParallaxImageCard({
  src,
  alt,
  eyebrow,
  title,
  description,
  className,
  imageClassName
}: ParallaxImageCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  const contentY = useTransform(scrollYProgress, [0, 1], [16, -12]);

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "panel group relative isolate overflow-hidden rounded-[2rem] border border-brand-line/80",
        className
      )}
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          className={cn(
            "object-cover opacity-80 saturate-[0.92] transition duration-700 ease-premium group-hover:scale-[1.06] group-hover:saturate-100",
            imageClassName
          )}
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority={false}
        />
      </motion.div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,255,156,0.20),transparent_26%),radial-gradient(circle_at_80%_10%,rgba(220,255,79,0.16),transparent_24%),linear-gradient(180deg,rgba(7,10,11,0.12),rgba(7,10,11,0.74)_48%,rgba(7,10,11,0.94)_100%)]" />
      <div className="absolute inset-0 bg-grid bg-[size:44px_44px] opacity-[0.12]" />
      <div className="absolute inset-[1px] rounded-[inherit] border border-white/8 opacity-60" />
      <div className="absolute -left-12 top-8 h-32 w-32 rounded-full bg-brand-accent/20 blur-3xl transition duration-700 group-hover:scale-110 group-hover:bg-brand-accent/32" />
      <div className="absolute -bottom-10 right-0 h-36 w-36 rounded-full bg-brand-cyan/15 blur-3xl transition duration-700 group-hover:scale-110 group-hover:bg-brand-cyan/25" />
      <div className="absolute inset-x-[14%] top-0 h-24 rounded-full bg-white/10 blur-3xl opacity-30 transition duration-700 group-hover:opacity-45" />

      <motion.div
        style={{ y: contentY }}
        className="relative z-10 flex min-h-[360px] flex-col justify-end p-6 sm:p-8"
      >
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
            {eyebrow}
          </p>
        ) : null}
        {title ? (
          <h3 className="mt-3 max-w-xl font-display text-2xl leading-tight text-brand-text sm:text-3xl">
            {title}
          </h3>
        ) : null}
        {description ? (
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-brand-muted sm:text-base">
            {description}
          </p>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
