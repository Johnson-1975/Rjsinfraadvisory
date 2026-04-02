"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { services } from "@/lib/site";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { Card } from "@/components/ui/card";
import { ParallaxImageCard } from "@/components/ui/parallax-image-card";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { cardStagger, cardItem } from "@/lib/motion";

export function ServicesSection() {
  return (
    <SectionWrapper tone="canvas">
      <AnimatedHeading
        eyebrow="Services"
        title="End-to-end real estate solutions for every strategic move."
        description="From land deals to investment structuring, our service portfolio is designed to reduce risk and maximize confidence."
        align="center"
      />

      <AnimatedReveal delay={0.1} className="mt-12">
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
        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 perspective-1200"
        variants={cardStagger(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {services.map((service) => (
          <motion.div key={service.title} variants={cardItem()}>
            <Card
              variant="service"
              eyebrow="Service"
              title={service.title}
              description={service.description}
              footer={
                <p className="text-[10px] font-bold leading-relaxed uppercase tracking-[0.2em] text-brand-accent brightness-110">
                  {service.outcome}
                </p>
              }
            />
          </motion.div>
        ))}
      </motion.div>

      <AnimatedReveal delay={0.15} className="mt-12 text-center">
        <Link href="/services" className="button-secondary">
          View Detailed Services
        </Link>
      </AnimatedReveal>
    </SectionWrapper>
  );
}
