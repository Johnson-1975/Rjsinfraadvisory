"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { services } from "@/lib/site";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { Card } from "@/components/ui/card";
import { ParallaxImageCard } from "@/components/ui/parallax-image-card";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { AnimatedHeading } from "@/components/ui/animated-heading";

const parent = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.08
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }
};

export function ServicesSection() {
  return (
    <SectionWrapper tone="canvas">
      <AnimatedHeading
          eyebrow="Services"
          title="End-to-end real estate solutions for every strategic move."
          description="From land deals to investment structuring, our service portfolio is designed to reduce risk and maximize confidence."
          align="center"
      />

      <AnimatedReveal delay={0.08} className="mt-10">
        <ParallaxImageCard
          src="/hero-skyline.png"
          alt="Premium services visual for real estate and investment advisory"
          eyebrow="Visual Strategy"
          title="Suggested imagery: luxury homes, development corridors, skyline growth, plotted communities, and capital-network visuals."
          description="Placement: wide banner above the service grid or layered behind the cards. Overlay: black gradient, map lines, and neon green hover glow."
          className="min-h-[300px]"
          imageClassName="object-[center_38%]"
        />
      </AnimatedReveal>

      <motion.div
        className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        variants={parent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {services.map((service) => (
          <motion.div key={service.title} variants={item}>
            <Card
              variant="service"
              eyebrow="Service"
              title={service.title}
              description={service.description}
              footer={
                <p className="text-xs leading-relaxed uppercase tracking-[0.18em] text-brand-accent">
                  {service.outcome}
                </p>
              }
            />
          </motion.div>
        ))}
      </motion.div>

      <AnimatedReveal delay={0.14} className="mt-10 text-center">
        <Link href="/services" className="button-secondary">
          View Detailed Services
        </Link>
      </AnimatedReveal>
    </SectionWrapper>
  );
}
