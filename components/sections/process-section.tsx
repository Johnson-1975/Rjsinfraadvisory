"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/lib/site";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { fadeInUp, staggerContainer } from "@/lib/motion";

export function ProcessSection() {
  return (
    <SectionWrapper tone="canvas">
      <div className="grid gap-10 lg:grid-cols-[0.9fr,1.1fr] lg:items-start">
        <AnimatedHeading
          eyebrow="Advisory Process"
          title="A clear path from opportunity discovery to transaction confidence."
          description="The system is designed to reduce noise, improve filtering, and give clients stronger clarity before capital is committed."
        />

        <motion.div
          className="grid gap-4"
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {processSteps.map((step, index) => (
            <motion.article
              key={step.title}
              variants={fadeInUp(18)}
              className="panel relative overflow-hidden p-6"
            >
              <div className="absolute left-0 top-0 h-full w-1 bg-brand-accent/70" />
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-accent/40 bg-brand-accent/10 font-display text-sm text-brand-accent">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl text-brand-text">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted sm:text-base">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
