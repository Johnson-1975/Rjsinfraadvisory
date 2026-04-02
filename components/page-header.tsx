import { ParallaxImageCard } from "@/components/ui/parallax-image-card";
import { Container } from "@/components/ui/container";
import { AnimatedReveal } from "@/components/ui/animated-reveal";

type PageHeaderProps = {
  title: string;
  description: string;
  eyebrow?: string;
};

export function PageHeader({
  title,
  description,
  eyebrow = "RJS Infra Advisory"
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-hero py-20 sm:py-24">
      <div className="absolute inset-0 -z-10 bg-grid bg-[size:56px_56px] opacity-20" />
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-brand-accent/50 to-transparent" />
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.94fr,1.06fr] lg:items-end">
          <AnimatedReveal className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand-accent">
              {eyebrow}
            </p>
            <h1 className="text-balance font-display text-4xl font-semibold leading-tight sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg">
              {description}
            </p>
          </AnimatedReveal>

          <AnimatedReveal delay={0.12}>
            <ParallaxImageCard
              src="/hero-skyline.png"
              alt="Premium skyline and real estate advisory visual"
              eyebrow="Visual Direction"
              title="Dark-glass positioning with investment-grade visual energy."
              description="Suggested imagery: skyline aerials, premium towers, land-planning maps, and luxury residential visuals under neon-accent overlays."
              className="min-h-[320px]"
              imageClassName="object-[center_22%]"
            />
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  );
}
