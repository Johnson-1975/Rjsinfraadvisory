import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { LeadershipSection } from "@/components/sections/leadership-section";
import { ProcessSection } from "@/components/sections/process-section";
import { CtaBanner } from "@/components/sections/cta-banner";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { Container } from "@/components/ui/container";
import { ParallaxImageCard } from "@/components/ui/parallax-image-card";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  advisoryPillars,
  companyNarrative,
  locations,
  site,
  trustIndicators
} from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about RJS Infra Advisory, its leadership, advisory philosophy, and market approach."
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About The Firm"
        title="A real estate advisory company built around clarity, conviction, and execution support."
        description={site.tagline}
      />

      <section className="py-18 sm:py-22">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.05fr,0.95fr]">
            <AnimatedReveal>
              <SectionHeading
                eyebrow="Company Profile"
                title="Designed for clients who need more than listings."
                description="RJS Infra Advisory operates as a decision partner for high-value land and real estate transactions, helping clients move with stronger legal visibility and market context."
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-brand-muted">
                {companyNarrative.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={0.1} className="grid gap-5">
              <ParallaxImageCard
                src="/hero-skyline.png"
                alt="Premium skyline visual for company profile"
                eyebrow="Visual Story"
                title="Advisory built for high-value opportunities, not generic listings."
                description="Suggested imagery: skyline aerials, land-corridor maps, luxury villa communities, or premium tower exteriors with a dark gradient and neon edge glow."
                className="min-h-[360px]"
                imageClassName="object-[center_28%]"
              />
              <div className="glass-panel p-7 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
                  Trust Indicators
                </p>
                <div className="mt-5 grid gap-3">
                  {trustIndicators.map((indicator) => (
                    <div
                      key={indicator}
                      className="rounded-2xl border border-brand-line bg-brand-canvas px-4 py-4 text-sm text-brand-muted"
                    >
                      {indicator}
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedReveal>
          </div>
        </Container>
      </section>

      <section className="py-18 sm:py-22">
        <Container>
          <SectionHeading
            eyebrow="Advisory Pillars"
            title="The operating principles behind every recommendation."
            description="The company profile translates into three repeatable strategic strengths."
            center
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {advisoryPillars.map((pillar, index) => (
              <AnimatedReveal key={pillar.title} delay={index * 0.06} className="panel p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                  Pillar 0{index + 1}
                </p>
                <h3 className="mt-3 font-display text-xl text-brand-text">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                  {pillar.description}
                </p>
              </AnimatedReveal>
            ))}
          </div>
        </Container>
      </section>

      <LeadershipSection />
      <ProcessSection />

      <section className="py-18 sm:py-22">
        <Container>
          <SectionHeading
            eyebrow="Markets We Serve"
            title="Regional familiarity where real demand and land intelligence matter."
            center
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {locations.map((location, index) => (
              <AnimatedReveal
                key={location}
                delay={index * 0.08}
                className="panel px-5 py-4 text-center font-display text-lg text-brand-text"
              >
                {location}
              </AnimatedReveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
