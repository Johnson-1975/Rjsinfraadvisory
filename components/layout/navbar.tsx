"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/site";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";
import { motionTransition } from "@/lib/motion";

type NavItem = {
  href: string;
  label: string;
};

export type NavbarProps = {
  brand?: string;
  items?: NavItem[];
  ctaLabel?: string;
  ctaHref?: string;
  sticky?: boolean;
  className?: string;
};

export function Navbar({
  brand = "RJS Infra Advisory",
  items = navLinks,
  ctaLabel = "Book Consultation",
  ctaHref = "/contact",
  sticky = true,
  className
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const progressScaleX = useSpring(0, { stiffness: 120, damping: 24, mass: 0.3 });

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 24);
      const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = pageHeight > 0 ? latest / pageHeight : 0;
      progressScaleX.set(progress);
    });
  }, [progressScaleX, scrollY]);

  function isActive(href: string) {
    return href === "/" ? pathname === href : pathname.startsWith(href);
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={motionTransition.base}
      className={cn(
        "top-0 z-50 border-b border-brand-line/70 bg-brand-bg/90 backdrop-blur-xl transition duration-300 ease-premium",
        isScrolled && "border-brand-accent/30 bg-brand-bg/80 shadow-[0_12px_48px_rgba(0,0,0,0.28)]",
        sticky ? "sticky" : "relative",
        className
      )}
    >
      <motion.div
        style={{ scaleX: progressScaleX, originX: 0 }}
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-brand-accent via-brand-cyan to-brand-accent"
      />
      <Container>
        <div className={cn("flex items-center justify-between transition-all duration-300 ease-premium", isScrolled ? "h-14" : "h-16")}>
          <Link href="/" className="font-display text-lg font-semibold tracking-tight text-brand-text">
            {brand}
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {items.map((link) => (
              <motion.div key={link.href} whileHover={{ y: -1 }}>
                <Link
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition duration-300 ease-premium hover:text-brand-accent",
                    isActive(link.href) ? "text-brand-accent" : "text-brand-muted"
                  )}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div whileHover={{ y: -1 }}>
              <Link href={ctaHref} className="button-primary px-5 py-2">
                {ctaLabel}
              </Link>
            </motion.div>
          </nav>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-line bg-brand-canvas text-brand-text transition hover:border-brand-accent hover:text-brand-accent md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
            </span>
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={motionTransition.quick}
            id="mobile-navigation"
            className="border-t border-brand-line bg-brand-canvas md:hidden"
          >
            <Container className="py-4">
              <div className="flex flex-col gap-4">
                {items.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-sm font-medium transition hover:text-brand-accent",
                      isActive(link.href) ? "text-brand-accent" : "text-brand-muted"
                    )}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href={ctaHref}
                  className="button-primary w-fit px-5 py-2"
                  onClick={() => setMenuOpen(false)}
                >
                  {ctaLabel}
                </Link>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
