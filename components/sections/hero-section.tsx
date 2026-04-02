"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ParallaxImageCard } from "@/components/ui/parallax-image-card";
import { heroHighlights, services, site } from "@/lib/site";
import { fadeInScale, fadeInUp, staggerContainer } from "@/lib/motion";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-hero py-22 sm:py-30">
      <div className="absolute inset-0 -z-10 bg-grid bg-[size:56px_56px] opacity-20" />
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-brand-accent/50 to-transparent" />
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[42%] bg-[linear-gradient(180deg,rgba(0,255,156,0.08),rgba(0,0,0,0))] lg:block" />

      <Container className="relative z-10">
        <div className="grid gap-10 lg:grid-cols-[1.12fr,0.88fr] lg:items-end">
          <motion.div
            variants={staggerContainer(0.09)}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.p variants={fadeInUp(12)} className="neon-pill">
              Premium Real Estate + Financial Advisory
            </motion.p>
            <motion.h1
              variants={fadeInUp(18)}
              className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.02] text-brand-text sm:text-6xl"
            >
              Strategic land and real estate advisory for high-conviction decisions.
            </motion.h1>
            <motion.p
              variants={fadeInUp(20)}
              className="mt-6 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-xl"
            >
              {site.description}
            </motion.p>

            <motion.div variants={fadeInUp(22)} className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact">
                <Button>{site.consultationLabel}</Button>
              </Link>
              <Link href="/services">
                <Button variant="secondary">Explore Services</Button>
              </Link>
            </motion.div>

            <motion.div
              variants={staggerContainer(0.06)}
              className="mt-8 grid gap-3 sm:grid-cols-3"
            >
              {heroHighlights.map((highlight) => (
                <motion.div
                  key={highlight}
                  variants={fadeInScale(16)}
                  whileHover={{ y: -4 }}
                  className="glass-panel px-4 py-4 text-sm text-brand-muted"
                >
                  {highlight}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div variants={fadeInScale(18)} initial="hidden" animate="visible">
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
              <div className="glass-panel grid gap-4 p-5">
                {services.slice(0, 3).map((service) => (
                  <motion.div
                    key={service.title}
                    whileHover={{ x: 4 }}
                    className="rounded-2xl border border-brand-line bg-brand-bg/80 p-4"
                  >
                    <p className="font-semibold text-brand-text">{service.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                      {service.outcome}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
