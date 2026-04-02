import Link from "next/link";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function CtaBanner() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <AnimatedReveal className="relative overflow-hidden rounded-[2rem] border border-brand-line bg-brand-canvas p-8 shadow-panel sm:p-12">
          <div className="absolute -left-8 top-0 h-36 w-36 rounded-full bg-brand-cyan/10 blur-3xl" />
          <div className="absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-brand-accent/15 blur-3xl" />

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-accent">
            High-Intent Advisory CTA
          </p>
          <h2 className="mt-3 max-w-3xl text-balance font-display text-3xl font-semibold leading-tight text-brand-text sm:text-4xl">
            Ready to evaluate your next strategic property move with more clarity?
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-muted">
            Schedule a focused advisory conversation around land procurement, plotted
            development, residential acquisition, or investment structuring.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link href="/contact">
              <Button>{site.consultationLabel}</Button>
            </Link>
            <Link href={site.whatsappHref} target="_blank" rel="noreferrer">
              <Button variant="secondary">WhatsApp</Button>
            </Link>
            <Link href={site.callHref}>
              <Button variant="secondary">Call {site.phoneDisplay}</Button>
            </Link>
          </div>
        </AnimatedReveal>
      </Container>
    </section>
  );
}
