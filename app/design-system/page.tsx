import type { Metadata } from "next";
import {
  AnimatedHeading,
  Button,
  Card,
  SectionWrapper,
  StatsCounter
} from "@/components/ui";
import { designTokens, uiTemplateDetails } from "@/lib/site";

export const metadata: Metadata = {
  title: "Design System",
  description: "Reusable component library showcase for RJS Infra Advisory."
};

const propsExamples = {
  button: `type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
} & Omit<HTMLMotionProps<"button">, "children">;`,
  card: `type CardProps =
  | {
      variant?: "service";
      title: string;
      description: string;
      eyebrow?: string;
      icon?: ReactNode;
      footer?: ReactNode;
      className?: string;
    }
  | {
      variant: "testimonial";
      title: string;
      description: string;
      author: string;
      role?: string;
      eyebrow?: string;
      footer?: ReactNode;
      className?: string;
    };`,
  section: `type SectionWrapperProps = {
  id?: string;
  children: ReactNode;
  tone?: "base" | "canvas";
  padding?: "md" | "lg" | "xl";
  maxWidth?: "screen" | "7xl" | "6xl" | "5xl";
  className?: string;
  contentClassName?: string;
};`,
  heading: `type AnimatedHeadingProps = {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  titleAs?: ElementType;
  className?: string;
};`,
  stats: `type StatsCounterProps = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  description?: string;
  tone?: "accent" | "neutral";
  className?: string;
};`,
  navbarFooter: `type NavbarProps = {
  brand?: string;
  items?: { href: string; label: string }[];
  ctaLabel?: string;
  ctaHref?: string;
  sticky?: boolean;
  className?: string;
};

type FooterProps = {
  brand?: string;
  description?: string;
  links?: { href: string; label: string }[];
  locationList?: string[];
  copyrightName?: string;
  className?: string;
};`
};

const usageExamples = {
  button: `<Button variant="primary" size="md">Book Consultation</Button>
<Button variant="secondary" size="md" rightIcon={<ArrowRight />}>Explore Services</Button>
<Button isLoading fullWidth>Submitting</Button>`,
  card: `<Card
  variant="service"
  eyebrow="Service"
  title="Land Procurement"
  description="Source high-potential land with legal clarity."
/>
<Card variant="testimonial" title="Trusted execution across every stage." description="RJS Infra helped us structure and close a complex acquisition." author="Investor Client" role="Hyderabad" />`,
  section: `<SectionWrapper tone="canvas" padding="xl" maxWidth="6xl">
  <AnimatedHeading eyebrow="Services" title="End-to-end real estate solutions." highlight="that scale" />
</SectionWrapper>`,
  stats: `<StatsCounter label="Years Experience" value={30} suffix="+" />
<StatsCounter label="Transparent Pricing" value={100} suffix="%" tone="neutral" />`,
  layout: `<Navbar
  brand="RJS Infra Advisory"
  items={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }]}
  ctaLabel="Book Consultation"
  ctaHref="/contact"
/>
<Footer
  brand="RJS Infra Advisory"
  description="Trusted partner in land and real estate advisory."
  links={[{ href: "/about", label: "About" }]}
  locationList={["Hyderabad", "Mumbai"]}
/>
`,
  heading: `<AnimatedHeading
  eyebrow="Insights"
  title="Reusable components"
  highlight="for every page"
  description="Typed, animated, and theme-aware."
  align="center"
/>`
};

export default function DesignSystemPage() {
  return (
    <>
      <SectionWrapper>
        <AnimatedHeading
          eyebrow="Component Library"
          title="Reusable UI primitives for scalable pages"
          description="Each component is typed, animated with Framer Motion, and styled with Tailwind tokens."
          align="center"
        />
      </SectionWrapper>

      <SectionWrapper tone="canvas">
        <AnimatedHeading
          eyebrow="Brand Tokens"
          title="Visual foundations"
          description="The design language combines technical credibility with premium dark-mode contrast and selective neon emphasis."
        />
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {designTokens.map((tokenGroup) => (
            <div key={tokenGroup.category} className="panel p-5">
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
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <AnimatedHeading
          eyebrow="Template Library"
          title="Conversion-ready section patterns"
          description="These templates are the reusable page-building blocks that keep the site consistent as new pages are added."
        />
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {uiTemplateDetails.map((template) => (
            <div key={template.title} className="panel p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                Template
              </p>
              <h3 className="mt-3 font-display text-xl text-brand-text">{template.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                {template.summary}
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.16em] text-brand-cyan">
                {template.useCase}
              </p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper tone="canvas">
        <AnimatedHeading eyebrow="Buttons" title="Primary and secondary actions" />
        <div className="mt-6 flex flex-wrap gap-4">
          <Button variant="primary">Book Consultation</Button>
          <Button variant="secondary">Explore Services</Button>
          <Button isLoading>Submitting</Button>
        </div>
        <pre className="panel mt-6 overflow-x-auto p-4 text-xs text-brand-muted">
          <code>{propsExamples.button}</code>
        </pre>
        <pre className="panel mt-6 overflow-x-auto p-4 text-xs text-brand-muted">
          <code>{usageExamples.button}</code>
        </pre>
      </SectionWrapper>

      <SectionWrapper>
        <AnimatedHeading eyebrow="Cards" title="Service and testimonial card variants" />
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Card
            variant="service"
            eyebrow="Service"
            title="Land Procurement"
            description="Source high-potential land with legal clarity and long-term upside."
          />
          <Card
            variant="testimonial"
            title="Trusted execution across every stage."
            description="RJS Infra helped us structure and close a complex acquisition with complete visibility."
            author="Investor Client"
            role="Hyderabad"
          />
        </div>
        <pre className="panel mt-6 overflow-x-auto p-4 text-xs text-brand-muted">
          <code>{propsExamples.card}</code>
        </pre>
        <pre className="panel mt-6 overflow-x-auto p-4 text-xs text-brand-muted">
          <code>{usageExamples.card}</code>
        </pre>
      </SectionWrapper>

      <SectionWrapper tone="canvas">
        <AnimatedHeading eyebrow="Animated Heading" title="Configurable heading primitive" />
        <div className="mt-6">
          <AnimatedHeading
            eyebrow="Reusable Title Block"
            title="Build consistent sections"
            highlight="with one API"
            description="Supports left/center alignment and semantic heading tags."
            align="center"
          />
        </div>
        <pre className="panel mt-6 overflow-x-auto p-4 text-xs text-brand-muted">
          <code>{propsExamples.heading}</code>
        </pre>
        <pre className="panel mt-6 overflow-x-auto p-4 text-xs text-brand-muted">
          <code>{usageExamples.heading}</code>
        </pre>
      </SectionWrapper>

      <SectionWrapper>
        <AnimatedHeading eyebrow="Stats" title="Animated counters for KPIs" />
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <StatsCounter label="Years Experience" value={30} suffix="+" />
          <StatsCounter label="Transparent Pricing" value={100} suffix="%" />
          <StatsCounter label="Funding Access" value={1000} suffix="Cr+" />
        </div>
        <pre className="panel mt-6 overflow-x-auto p-4 text-xs text-brand-muted">
          <code>{propsExamples.stats}</code>
        </pre>
        <pre className="panel mt-6 overflow-x-auto p-4 text-xs text-brand-muted">
          <code>{usageExamples.stats}</code>
        </pre>
      </SectionWrapper>

      <SectionWrapper tone="canvas">
        <AnimatedHeading eyebrow="Layout Components" title="Section wrapper, navbar, and footer APIs" />
        <div className="mt-6 grid gap-6">
          <pre className="panel overflow-x-auto p-4 text-xs text-brand-muted">
            <code>{propsExamples.section}</code>
          </pre>
          <pre className="panel overflow-x-auto p-4 text-xs text-brand-muted">
            <code>{usageExamples.section}</code>
          </pre>
          <pre className="panel overflow-x-auto p-4 text-xs text-brand-muted">
            <code>{propsExamples.navbarFooter}</code>
          </pre>
          <pre className="panel overflow-x-auto p-4 text-xs text-brand-muted">
            <code>{usageExamples.layout}</code>
          </pre>
        </div>
      </SectionWrapper>
    </>
  );
}
