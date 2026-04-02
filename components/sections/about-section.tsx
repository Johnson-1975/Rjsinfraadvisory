import Link from "next/link";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.15fr,1fr] lg:items-center">
          <AnimatedReveal>
            <SectionHeading
              eyebrow="Who We Are"
              title="Real estate advisory built on legal clarity and investment conviction."
              description="RJS Infra Advisory helps clients unlock high-quality real estate opportunities with transparent guidance, deep market insight, and complete transaction support."
            />
            <p className="mt-6 text-base leading-relaxed text-slate/85">
              Our team specializes in land procurement, villa plots, residential
              opportunities, and high-value investment advisory. Every opportunity
              is evaluated through legal verification, location fundamentals, and
              long-term return potential.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-ink"
            >
              Learn More About Us
            </Link>
          </AnimatedReveal>

          <AnimatedReveal
            delay={0.15}
            className="rounded-3xl bg-gradient-to-br from-mist to-white p-7 shadow-soft sm:p-10"
          >
            <h3 className="text-2xl font-semibold text-ink">Why clients trust us</h3>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-slate/85 sm:text-base">
              <li>Comprehensive legal verification before every recommendation.</li>
              <li>ROI-focused sourcing with location and demand intelligence.</li>
              <li>End-to-end support from discovery to closure and beyond.</li>
              <li>Clear communication with transparent advisory at every stage.</li>
            </ul>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  );
}
