"use client";

import { motion } from "framer-motion";
import { faqItems } from "@/lib/site";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { motionTransition } from "@/lib/motion";

export function FaqSection() {
  return (
    <SectionWrapper tone="canvas">
      <AnimatedHeading
        eyebrow="FAQ"
        title="Answers that remove friction before the first consultation."
        description="This section is designed for both buyer confidence and SEO depth around the firm’s advisory model."
        align="center"
      />

      <div className="mx-auto mt-10 grid max-w-4xl gap-4">
        {faqItems.map((item, index) => (
          <motion.details
            key={item.question}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ ...motionTransition.base, delay: index * 0.04 }}
            className="panel group p-5"
          >
            <summary className="cursor-pointer list-none font-display text-lg text-brand-text marker:hidden">
              {item.question}
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
              {item.answer}
            </p>
          </motion.details>
        ))}
      </div>
    </SectionWrapper>
  );
}
