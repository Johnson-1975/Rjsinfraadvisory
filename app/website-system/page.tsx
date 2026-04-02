import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  animationSystem,
  codeStructure,
  componentLibrary,
  contentSystem,
  designTokens,
  designSystemPrinciples,
  performanceChecklist,
  pageBlueprints,
  site,
  templateLibrary,
  uiTemplateDetails
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Website System",
  description:
    "Complete website system for RJS Infra Advisory including design system, templates, content model, animation rules, and code structure."
};

const deliverySteps = [
  {
    title: "Step 1: Design System",
    items: designSystemPrinciples
  },
  {
    title: "Step 2: UI Templates",
    items: templateLibrary
  },
  {
    title: "Step 3: Content System",
    items: [
      "Centralized company profile content in lib/site.ts",
      "Outcome-driven service messaging and trust indicators",
      "FAQ content for objection handling and SEO depth",
      "Audience-specific messaging for investors, developers, and buyers"
    ]
  },
  {
    title: "Step 4: Animation System",
    items: [
      "Shared motion timing and easing in lib/motion.ts",
      "Reusable reveal and stagger patterns for section choreography",
      "Page transitions via app/template.tsx",
      "Reduced-motion aware motion provider for accessibility"
    ]
  },
  {
    title: "Step 5: Code Structure",
    items: codeStructure
  }
];

const implementationLayers = [
  {
    title: "Brand Direction",
    description:
      "Premium dark surfaces, neon green actions, restrained cyan support, and technical typography tuned for finance-adjacent trust."
  },
  {
    title: "Conversion Architecture",
    description:
      "Every page moves from positioning to qualification, then proof, objection handling, and finally contact capture."
  },
  {
    title: "Scalable Codebase",
    description:
      "Content, components, templates, and motion rules are separated so the site can expand into campaigns and new markets cleanly."
  }
];

export default function WebsiteSystemPage() {
  return (
    <>
      <PageHeader
        eyebrow="Agency Delivery"
        title="Complete animated website system for RJS Infra Advisory."
        description="This page documents the full build step by step: brand direction, templates, content model, motion system, component architecture, and implementation structure."
      />

      <section className="py-18 sm:py-22">
        <Container>
          <SectionHeading
            eyebrow="System Overview"
            title="A premium dark-theme website built for trust, lead conversion, and future scale."
            description={`${site.name} now has a reusable website foundation built on Next.js, Tailwind CSS, and Framer Motion with a stronger advisory tone and more deliberate conversion structure.`}
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {implementationLayers.map((layer, index) => (
              <AnimatedReveal key={layer.title} delay={index * 0.06} className="panel p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                  Layer 0{index + 1}
                </p>
                <h3 className="mt-3 font-display text-2xl text-brand-text">{layer.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-brand-muted">
                  {layer.description}
                </p>
              </AnimatedReveal>
            ))}
          </div>

          <div className="mt-10 grid gap-5">
            {deliverySteps.map((step, index) => (
              <AnimatedReveal key={step.title} delay={index * 0.05} className="panel p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                  {step.title}
                </p>
                <div className="mt-5 grid gap-3">
                  {step.items.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-brand-line bg-brand-canvas px-4 py-4 text-sm leading-relaxed text-brand-muted"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-18 sm:py-22">
        <Container>
          <SectionHeading
            eyebrow="Step 1"
            title="Design system foundations"
            description="The visual language is engineered to feel like premium land advisory rather than generic corporate finance."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-[0.9fr,1.1fr]">
            <AnimatedReveal className="panel p-6 sm:p-8">
              <div className="grid gap-5">
                {designSystemPrinciples.map((principle) => (
                  <div
                    key={principle}
                    className="rounded-2xl border border-brand-line bg-brand-canvas px-4 py-4 text-sm leading-relaxed text-brand-muted"
                  >
                    {principle}
                  </div>
                ))}
              </div>
            </AnimatedReveal>

            <div className="grid gap-5">
              {designTokens.map((tokenGroup, index) => (
                <AnimatedReveal
                  key={tokenGroup.category}
                  delay={index * 0.06}
                  className="panel p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                    {tokenGroup.category}
                  </p>
                  <div className="mt-4 grid gap-3">
                    {tokenGroup.items.map((item) => (
                      <div
                        key={item}
                        className="rounded-2xl border border-brand-line bg-brand-bg/70 px-4 py-4 text-sm leading-relaxed text-brand-muted"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </AnimatedReveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-18 sm:py-22">
        <Container>
          <SectionHeading
            eyebrow="Step 2"
            title="UI templates built for advisory funnels"
            description="Each section works as a reusable conversion block, not a one-off composition."
            center
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {uiTemplateDetails.map((template, index) => (
              <AnimatedReveal key={template.title} delay={index * 0.05} className="panel p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                  Template
                </p>
                <h3 className="mt-3 font-display text-2xl text-brand-text">{template.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                  {template.summary}
                </p>
                <p className="mt-5 text-xs uppercase tracking-[0.16em] text-brand-cyan">
                  Use case: {template.useCase}
                </p>
              </AnimatedReveal>
            ))}
          </div>
          <div className="mt-10 panel p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
              Core Template Stack
            </p>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {templateLibrary.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-brand-line bg-brand-canvas px-4 py-4 text-sm leading-relaxed text-brand-muted"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-18 sm:py-22">
        <Container>
          <div className="grid gap-5 lg:grid-cols-2">
            <AnimatedReveal className="panel p-6 sm:p-8">
              <SectionHeading
                eyebrow="Step 3"
                title="Content system"
                description="Messaging is pulled from a centralized profile model so pages stay consistent as the site grows."
              />
              <div className="mt-6 grid gap-3">
                {contentSystem.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-brand-line bg-brand-canvas px-4 py-4 text-sm leading-relaxed text-brand-muted"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={0.08} className="panel p-6 sm:p-8">
              <SectionHeading
                eyebrow="Step 4"
                title="Animation system"
                description="Motion is designed to support trust and scanning, not distract from high-stakes advisory content."
              />
              <div className="mt-6 grid gap-3">
                {animationSystem.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-brand-line bg-brand-canvas px-4 py-4 text-sm leading-relaxed text-brand-muted"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </AnimatedReveal>
          </div>
        </Container>
      </section>

      <section className="py-18 sm:py-22">
        <Container>
          <div className="grid gap-5 lg:grid-cols-2">
            <AnimatedReveal className="panel p-6 sm:p-8">
              <SectionHeading
                eyebrow="Step 5"
                title="Component library"
                description="Reusable primitives power both marketing pages and future landing pages with the same visual rules."
              />
              <div className="mt-6 grid gap-3">
                {componentLibrary.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-brand-line bg-brand-canvas px-4 py-4 text-sm leading-relaxed text-brand-muted"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={0.08} className="panel p-6 sm:p-8">
              <SectionHeading
                eyebrow="Step 6"
                title="Performance and SEO readiness"
                description="The system is structured to stay fast, indexable, and easy to ship into production."
              />
              <div className="mt-6 grid gap-3">
                {performanceChecklist.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-brand-line bg-brand-canvas px-4 py-4 text-sm leading-relaxed text-brand-muted"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </AnimatedReveal>
          </div>
        </Container>
      </section>

      <section className="py-18 sm:py-22">
        <Container>
          <SectionHeading
            eyebrow="Step 7"
            title="Next.js, Tailwind, and Framer Motion code structure"
            description="The implementation is intentionally split so content, layout, sections, and motion can evolve independently."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-[0.95fr,1.05fr]">
            <AnimatedReveal className="panel p-6 sm:p-8">
              <pre className="overflow-x-auto text-sm leading-7 text-brand-muted">
                <code>{`app/
  layout.tsx
  template.tsx
  page.tsx
  about/page.tsx
  services/page.tsx
  contact/page.tsx
  design-system/page.tsx
  website-system/page.tsx
components/
  layout/
  providers/
  sections/
  ui/
lib/
  cn.ts
  motion.ts
  site.ts`}</code>
              </pre>
            </AnimatedReveal>

            <AnimatedReveal delay={0.08} className="panel p-6 sm:p-8">
              <div className="grid gap-3">
                {codeStructure.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-brand-line bg-brand-canvas px-4 py-4 text-sm leading-relaxed text-brand-muted"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </AnimatedReveal>
          </div>
        </Container>
      </section>

      <section className="py-18 sm:py-22">
        <Container>
          <SectionHeading
            eyebrow="Page-by-Page Build"
            title="Complete premium website structure for Home, About, Services, Leadership, and Contact."
            description="Every page below includes the section stack, layout logic, premium copy direction, motion system, image treatment, and CTA strategy."
          />

          <div className="mt-10 grid gap-6">
            {pageBlueprints.map((page, pageIndex) => (
              <AnimatedReveal
                key={page.page}
                delay={pageIndex * 0.04}
                className="glass-panel p-6 sm:p-8"
              >
                <div className="grid gap-6 lg:grid-cols-[0.8fr,1.2fr]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                      {page.page}
                    </p>
                    <h3 className="mt-3 font-display text-3xl text-brand-text">
                      {page.page} Page System
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-brand-muted">
                      {page.objective}
                    </p>
                  </div>

                  <div className="grid gap-4">
                    {page.sections.map((section, sectionIndex) => (
                      <div
                        key={section.title}
                        className="rounded-[1.5rem] border border-brand-line bg-brand-bg/70 p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                            Section 0{sectionIndex + 1}
                          </p>
                          <p className="text-xs uppercase tracking-[0.16em] text-brand-cyan">
                            {section.title}
                          </p>
                        </div>
                        <div className="mt-4 grid gap-3">
                          <div className="rounded-2xl border border-brand-line bg-brand-canvas px-4 py-4">
                            <p className="text-xs uppercase tracking-[0.16em] text-brand-accent">
                              UI Layout
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                              {section.layout}
                            </p>
                          </div>
                          <div className="rounded-2xl border border-brand-line bg-brand-canvas px-4 py-4">
                            <p className="text-xs uppercase tracking-[0.16em] text-brand-accent">
                              Content
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                              {section.content}
                            </p>
                          </div>
                          <div className="rounded-2xl border border-brand-line bg-brand-canvas px-4 py-4">
                            <p className="text-xs uppercase tracking-[0.16em] text-brand-accent">
                              Animation
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                              {section.animation}
                            </p>
                          </div>
                          <div className="rounded-2xl border border-brand-line bg-brand-canvas px-4 py-4">
                            <p className="text-xs uppercase tracking-[0.16em] text-brand-accent">
                              Image / Visual
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                              {section.visual}
                            </p>
                          </div>
                          <div className="rounded-2xl border border-brand-line bg-brand-canvas px-4 py-4">
                            <p className="text-xs uppercase tracking-[0.16em] text-brand-accent">
                              CTA Placement
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                              {section.cta}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-18 sm:py-22">
        <Container>
          <SectionHeading
            eyebrow="Reference Pages"
            title="Documentation and implementation views inside the app."
            center
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <AnimatedReveal className="panel p-6">
              <h3 className="font-display text-2xl text-brand-text">Design System</h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                Reusable component library with props structure, live examples, and
                Tailwind plus Framer Motion patterns.
              </p>
              <div className="mt-6">
                <Link href="/design-system">
                  <Button>Open Design System</Button>
                </Link>
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={0.08} className="panel p-6">
              <h3 className="font-display text-2xl text-brand-text">Live Website</h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                Full marketing website built from the new section templates and
                content architecture.
              </p>
              <div className="mt-6">
                <Link href="/">
                  <Button variant="secondary">Open Homepage</Button>
                </Link>
              </div>
            </AnimatedReveal>
          </div>
        </Container>
      </section>
    </>
  );
}
