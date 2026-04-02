"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ParallaxImageCard } from "@/components/ui/parallax-image-card";
import { heroHighlights, services, site } from "@/lib/site";
import {
  fadeInUp,
  fadeInScale,
  staggerContainer,
  heroCharacterStagger,
  heroCharacter,
  cardItem,
} from "@/lib/motion";

function SplitText({ text, className }: { text: string; className?: string }) {
  return (
    <motion.span variants={heroCharacterStagger()} className={className} aria-label={text}>
      {text.split("").map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          variants={heroCharacter()}
          className="inline-block"
          style={{ perspective: "1000px" }}
          aria-hidden="true"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100vh] overflow-hidden bg-brand-bg pt-32 pb-20 sm:pt-44 sm:pb-30"
    >
      {/* ─── BACKGROUND SYSTEM: slow zoom + parallax ─── */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-grid bg-[size:60px_60px] opacity-[0.12]" />
        <div className="absolute inset-y-0 right-0 hidden w-[45%] bg-[linear-gradient(180deg,rgba(220,255,79,0.06),transparent_60%)] lg:block" />
        <div className="absolute inset-x-[8%] top-0 h-40 rounded-full bg-white/[0.04] blur-3xl" />
      </motion.div>

      {/* ─── GLOW PULSE behind heading ─── */}
      <motion.div
        style={{ opacity: glowOpacity }}
        className="absolute left-1/2 top-[35%] -z-10 h-[700px] w-[900px] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="h-full w-full rounded-full bg-brand-accent/[0.07] blur-[140px] animate-pulse-soft" />
      </motion.div>
      <div className="absolute -left-[10%] top-[15%] -z-10 h-[500px] w-[500px] rounded-full bg-brand-cyan/[0.06] blur-[120px] animate-drift-slow" />
      <div className="absolute right-[-5%] bottom-[10%] -z-10 h-[400px] w-[400px] rounded-full bg-brand-accent/[0.04] blur-[100px] animate-drift-slow" style={{ animationDelay: "-8s" }} />
      <div className="absolute inset-x-[24%] top-[10%] -z-10 h-24 rounded-full bg-white/[0.035] blur-[90px]" />

      <Container className="relative z-10">
        <div className="grid gap-16 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
          {/* ─── LEFT: TEXT COLUMN ─── */}
          <motion.div
            variants={staggerContainer(0.12, 0.1)}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            {/* Pill */}
            <motion.div variants={fadeInUp(20)}>
              <span className="neon-pill">
                Elite Real Estate & Asset Advisory
              </span>
            </motion.div>

            {/* Heading with character stagger */}
            <motion.h1
              variants={fadeInUp(0)}
              className="mt-8 text-balance text-5xl font-bold leading-[0.92] text-brand-text sm:text-7xl lg:text-[5.5rem] tracking-tighter"
            >
              <motion.span
                variants={staggerContainer(0.04, 0.3)}
                initial="hidden"
                animate="visible"
                className="block"
              >
                <SplitText text="Strategic Capital." />
              </motion.span>
              <motion.span
                variants={staggerContainer(0.04, 0.6)}
                initial="hidden"
                animate="visible"
                className="block text-brand-accent brightness-110 drop-shadow-[0_0_20px_rgba(220,255,79,0.35)]"
              >
                <SplitText text="High-Conviction" />
              </motion.span>
              <motion.span
                variants={staggerContainer(0.04, 0.9)}
                initial="hidden"
                animate="visible"
                className="block"
              >
                <SplitText text="Decisions." />
              </motion.span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={fadeInUp(24)}
              className="mt-8 max-w-xl text-lg leading-relaxed text-brand-muted sm:text-xl font-medium"
            >
              {site.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeInUp(28)} className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact">
                <Button size="lg">{site.consultationLabel}</Button>
              </Link>
              <Link href="/services">
                <Button variant="secondary" size="lg">Explore Services</Button>
              </Link>
            </motion.div>

            {/* Highlight cards with depth stagger */}
            <motion.div
              variants={staggerContainer(0.08, 1.2)}
              className="mt-10 grid gap-3 sm:grid-cols-3"
            >
              {heroHighlights.map((highlight) => (
                <motion.div
                  key={highlight}
                  variants={cardItem()}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-panel px-5 py-5 text-sm text-brand-muted shadow-premium-card"
                >
                  {highlight}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* ─── RIGHT: IMAGE COLUMN ─── */}
          <motion.div
            variants={fadeInScale(40)}
            initial="hidden"
            animate="visible"
          >
            <ParallaxImageCard
              src="/hero-skyline.png"
              alt="Luxury skyline visual for RJS Infra Advisory"
              eyebrow="Advisory Snapshot"
              title="One premium partner across sourcing, structuring, diligence, and execution."
              description="Suggested imagery: skyline aerials, luxury towers, land-corridor maps, and high-end residential environments under a dark neon-treated overlay."
              className="min-h-[470px]"
              imageClassName="object-[center_30%]"
            />
            <div className="relative -mt-24 px-4 pb-4 sm:px-6">
              <motion.div
                variants={staggerContainer(0.1, 1.4)}
                initial="hidden"
                animate="visible"
                className="glass-panel grid gap-4 p-5"
              >
                {services.slice(0, 3).map((service) => (
                  <motion.div
                    key={service.title}
                    variants={cardItem()}
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-2xl border border-brand-line/40 bg-brand-bg/70 p-4 shadow-premium-card backdrop-blur-sm"
                  >
                    <p className="font-bold text-brand-text">{service.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                      {service.outcome}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
