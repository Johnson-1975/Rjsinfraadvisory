import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { AudienceSection } from "@/components/sections/audience-section";
import { ServicesSection } from "@/components/sections/services-section";
import { ProcessSection } from "@/components/sections/process-section";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaBanner } from "@/components/sections/cta-banner";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore RJS Infra Advisory services across land procurement, plotted development, residential property, investment advisory, dispute support, and project funding."
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Advisory Services"
        title="An integrated service stack for serious property and investment decisions."
        description="Each service is designed to reduce noise, surface better opportunities, and improve transaction confidence."
      />

      <ServicesSection />
      <AudienceSection />
      <ProcessSection />

      <section className="py-18 sm:py-22">
        <Container>
          <SectionHeading
            eyebrow="Outcome Focus"
            title="Every service is shaped around the decision the client actually needs to make."
            center
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <AnimatedReveal key={service.title} delay={index * 0.04} className="panel p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                  {service.title}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-brand-muted">
                  {service.outcome}
                </p>
              </AnimatedReveal>
            ))}
          </div>
        </Container>
      </section>

      <FaqSection />
      <CtaBanner />
    </>
  );
}
