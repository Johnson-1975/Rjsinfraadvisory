"use client";

import { motion } from "framer-motion";
import { trustIndicators } from "@/lib/site";
import { Container } from "@/components/ui/container";
import { motionTransition } from "@/lib/motion";

export function TrustStripSection() {
  return (
    <section className="border-y border-brand-line/70 bg-brand-canvas/80 py-4">
      <Container>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {trustIndicators.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3, scale: 1.01 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ ...motionTransition.base, delay: index * 0.05 }}
              className="rounded-full border border-brand-line bg-brand-bg/70 px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-brand-muted hover:border-brand-accent/50 hover:text-brand-text"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
