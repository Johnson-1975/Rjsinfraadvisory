"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/lib/site";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { Card } from "@/components/ui/card";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { fadeInUp, staggerContainer } from "@/lib/motion";

export function TestimonialsSection() {
  return (
    <SectionWrapper>
      <AnimatedHeading
        eyebrow="Client Confidence"
        title="Proof points designed to reduce hesitation."
        description="Real estate decisions move faster when trust, clarity, and execution discipline are visible from the first conversation."
        align="center"
      />

      <motion.div
        className="mt-10 grid gap-5 lg:grid-cols-2"
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        {testimonials.map((testimonial) => (
          <motion.div key={testimonial.author} variants={fadeInUp(18)}>
            <Card
              variant="testimonial"
              eyebrow="Testimonial"
              title={testimonial.title}
              description={testimonial.description}
              author={testimonial.author}
              role={testimonial.role}
            />
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
