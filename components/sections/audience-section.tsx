"use client";

import { motion } from "framer-motion";
import { audiences } from "@/lib/site";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { Card } from "@/components/ui/card";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { fadeInUp, staggerContainer } from "@/lib/motion";

export function AudienceSection() {
  return (
    <SectionWrapper>
      <AnimatedHeading
        eyebrow="Who We Serve"
        title="Built for serious buyers, investors, and developers."
        description="Every engagement is tailored to people making high-conviction real estate decisions, not casual browsing."
        align="center"
      />

      <motion.div
        className="mt-10 grid gap-5 md:grid-cols-3"
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {audiences.map((audience) => (
          <motion.div key={audience.title} variants={fadeInUp(18)}>
            <Card
              eyebrow="Audience"
              title={audience.title}
              description={audience.description}
              footer={
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                  Advisory-Led
                </p>
              }
            />
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
