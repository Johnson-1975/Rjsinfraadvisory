"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { locations, navLinks, site } from "@/lib/site";
import { cn } from "@/lib/cn";
import { motionTransition } from "@/lib/motion";

type FooterLink = {
  href: string;
  label: string;
};

export type FooterProps = {
  brand?: string;
  description?: string;
  links?: FooterLink[];
  locationList?: string[];
  copyrightName?: string;
  className?: string;
};

export function Footer({
  brand = "RJS Infra Advisory",
  description = "Trusted partner in land and real estate advisory with a focus on legal clarity, strategic investments, and long-term value creation.",
  links = navLinks,
  locationList = locations,
  copyrightName = "RJS Infra Advisory",
  className
}: FooterProps) {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={motionTransition.base}
      className={cn("border-t border-brand-line bg-brand-canvas py-14", className)}
    >
      <Container>
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="font-display text-xl font-semibold text-brand-text">{brand}</h3>
            <p className="mt-4 text-sm leading-relaxed text-brand-muted">
              {description}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-accent">
              Explore
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-brand-muted">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-brand-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-accent">
              Locations
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-brand-muted">
              {locationList.map((location) => (
                <li key={location}>{location}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-3 text-sm">
              <Link href={site.callHref} className="transition hover:text-brand-accent">
                Call: {site.phoneDisplay}
              </Link>
              <Link
                href={site.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-brand-accent"
              >
                WhatsApp: {site.phoneDisplay}
              </Link>
              <Link
                href={site.linkedinHref}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-brand-accent"
              >
                LinkedIn: Johnson Sunke
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-brand-line pt-6 text-xs text-brand-muted">
          <p>&copy; {new Date().getFullYear()} {copyrightName}. All rights reserved.</p>
        </div>
      </Container>
    </motion.footer>
  );
}
