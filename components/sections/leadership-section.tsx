"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { leaders } from "@/lib/site";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { Container } from "@/components/ui/container";
import { ParallaxImageCard } from "@/components/ui/parallax-image-card";
import { SectionHeading } from "@/components/ui/section-heading";

const parent = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.12
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }
};

export function LeadershipSection() {
  return (
    <section className="bg-brand-canvas py-18 sm:py-22">
      <Container>
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Leadership"
            title="Experienced leadership with a long-term value mindset."
            description="Our leadership team combines market intelligence with transparent advisory execution."
            center
          />
        </AnimatedReveal>

        <AnimatedReveal delay={0.08} className="mt-10">
          <ParallaxImageCard
            src="/hero-skyline.png"
            alt="Premium leadership backdrop suggestion"
            eyebrow="Leadership Visual"
            title="Suggested imagery: founder portraiture, premium office interiors, skyline-at-night, or investment-boardroom environments."
            description="Placement: wide banner above cards or image layer within leadership cards. Overlay: dark gradient, cyan-to-neon edge glow, and subtle parallax motion."
            className="min-h-[280px]"
            imageClassName="object-[center_24%]"
          />
        </AnimatedReveal>

        <motion.div
          className="mt-12 grid gap-6 md:grid-cols-2"
          variants={parent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {leaders.map((leader) => (
            <motion.article
              key={leader.name}
              variants={item}
              className="group panel relative overflow-hidden p-7 transition duration-300 ease-premium hover:border-brand-accent/60 hover:shadow-glow"
            >
              <div className="absolute left-0 top-0 h-1 w-full bg-brand-accent/75" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
                {leader.role}
              </p>
              <h3 className="mt-3 font-display text-2xl text-brand-text">{leader.name}</h3>
              <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
                {leader.bio}
              </p>
              {"linkedinHref" in leader && leader.linkedinHref ? (
                <Link
                  href={leader.linkedinHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex rounded-full border border-brand-line px-4 py-2 text-sm font-medium text-brand-text transition hover:border-brand-accent hover:text-brand-accent"
                >
                  View LinkedIn
                </Link>
              ) : null}
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
