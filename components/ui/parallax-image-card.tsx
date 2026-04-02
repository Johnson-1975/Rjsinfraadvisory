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
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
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
            "object-cover opacity-80 saturate-[0.9] transition duration-500 ease-premium group-hover:scale-[1.04]",
            imageClassName
          )}
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority={false}
        />
      </motion.div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,255,156,0.20),transparent_26%),linear-gradient(180deg,rgba(7,10,11,0.18),rgba(7,10,11,0.78)_50%,rgba(7,10,11,0.94)_100%)]" />
      <div className="absolute inset-0 bg-grid bg-[size:44px_44px] opacity-[0.12]" />
      <div className="absolute -left-12 top-8 h-32 w-32 rounded-full bg-brand-accent/20 blur-3xl transition duration-500 group-hover:bg-brand-accent/30" />
      <div className="absolute -bottom-10 right-0 h-36 w-36 rounded-full bg-brand-cyan/15 blur-3xl transition duration-500 group-hover:bg-brand-cyan/25" />

      <div className="relative z-10 flex min-h-[360px] flex-col justify-end p-6 sm:p-8">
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
      </div>
    </motion.div>
  );
}
