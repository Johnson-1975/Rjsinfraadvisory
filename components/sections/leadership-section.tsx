"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { leaders } from "@/lib/site";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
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
          className="mt-12 grid gap-8 md:grid-cols-2"
          variants={parent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {leaders.map((leader) => (
            <Card
              key={leader.name}
              variant="testimonial"
              eyebrow={leader.role}
              title={leader.name}
              description={leader.bio}
              tilt={true}
              footer={
                "linkedinHref" in leader && leader.linkedinHref ? (
                  <Link
                    href={leader.linkedinHref}
                    target="_blank"
                    rel="noreferrer"
                    className="button-secondary h-10 px-4 text-xs"
                  >
                    Connect on LinkedIn
                  </Link>
                ) : null
              }
            />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
