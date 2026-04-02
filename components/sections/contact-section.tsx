import Link from "next/link";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { Container } from "@/components/ui/container";
import { ParallaxImageCard } from "@/components/ui/parallax-image-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/contact-form";
import { contactInfo, locations, site } from "@/lib/site";

export function ContactSection() {
  return (
    <section className="py-18 sm:py-22">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr,1.1fr]">
          <AnimatedReveal>
            <SectionHeading
              eyebrow="Contact"
              title="Let's evaluate your next opportunity with confidence."
              description="Share your requirement and our advisory team will provide structured guidance for land, residential, or investment decisions."
            />

            <div className="mt-8">
              <ParallaxImageCard
                src="/hero-skyline.png"
                alt="Premium contact section real estate visual"
                eyebrow="Visual Cue"
                title="Suggested imagery: skyline, premium homes, corridor maps, or advisory office environments."
                description="Placement: left column hero-card or soft background layer. Overlay: deep charcoal gradient, subtle grid texture, and neon accent bloom."
                className="min-h-[300px]"
                imageClassName="object-[center_34%]"
              />
            </div>

            <div className="mt-8 space-y-5">
              {contactInfo.map((item) => (
                <article key={item.label} className="panel p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
                    {item.label}
                  </p>
                  {item.href ? (
                    <Link
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                      className="mt-2 inline-flex text-sm text-brand-text transition hover:text-brand-accent sm:text-base"
                    >
                      {item.value}
                    </Link>
                  ) : (
                    <p className="mt-2 text-sm text-brand-text sm:text-base">{item.value}</p>
                  )}
                </article>
              ))}
            </div>

            <div className="mt-8 panel p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
                Markets We Serve
              </p>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                {locations.join(" | ")}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href={site.callHref} className="button-secondary px-5 py-2">
                  Call Now
                </Link>
                <Link
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="button-primary px-5 py-2"
                >
                  WhatsApp Us
                </Link>
              </div>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.1}>
            <ContactForm />
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  );
}
