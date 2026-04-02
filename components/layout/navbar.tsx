"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/site";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";
import { motionTransition, easeSmooth } from "@/lib/motion";

type NavItem = {
  href: string;
  label: string;
};

export type NavbarProps = {
  brand?: string;
  items?: NavItem[];
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
};

export function Navbar({
  brand = "RJS Infra Advisory",
  items = navLinks,
  ctaLabel = "Book Consultation",
  ctaHref = "/contact",
  className
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();

  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 32);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function isActive(href: string) {
    return href === "/" ? pathname === href : pathname.startsWith(href);
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -30, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, ease: easeSmooth, delay: 0.2 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-premium",
        isScrolled
          ? "bg-brand-bg/70 backdrop-blur-2xl shadow-[0_0_60px_-15px_rgba(0,0,0,0.5)]"
          : "bg-transparent",
        className
      )}
    >
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX: progressScaleX, transformOrigin: "0%" }}
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-brand-accent via-brand-cyan to-brand-accent"
      />

      {/* Bottom laser glow */}
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-accent/40 to-transparent transition-opacity duration-700",
          isScrolled ? "opacity-100" : "opacity-0"
        )}
      />

      <Container className="relative">
        <div
          className={cn(
            "flex items-center justify-between transition-all duration-700 ease-premium",
            isScrolled ? "h-14" : "h-[4.5rem]"
          )}
        >
          {/* Brand */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 font-display text-xl font-bold tracking-tighter text-brand-text"
          >
            <motion.span
              className="h-2 w-2 rounded-full bg-brand-accent shadow-neon-sm"
              whileHover={{ scale: 2 }}
              transition={motionTransition.spring}
            />
            {brand}
          </Link>

          {/* Nav links */}
          <nav className="hidden items-center gap-9 md:flex">
            {items.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "nav-link-animated text-sm font-medium transition-colors duration-300 ease-premium",
                  isActive(link.href)
                    ? "text-brand-accent"
                    : "text-brand-muted hover:text-brand-accent"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href={ctaHref} className="button-primary px-5 py-2.5 text-xs">
              {ctaLabel}
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-line/50 bg-white/5 text-brand-text backdrop-blur-md transition-all duration-300 hover:border-brand-accent hover:text-brand-accent md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <div className="flex flex-col gap-[5px] transition-all">
              <span
                className={cn(
                  "block h-[1.5px] w-5 bg-current transition-all duration-300",
                  menuOpen && "translate-y-[3.25px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "block h-[1.5px] w-5 bg-current transition-all duration-300",
                  menuOpen && "-translate-y-[3.25px] -rotate-45"
                )}
              />
            </div>
          </button>
        </div>
      </Container>

      {/* Mobile nav */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, height: "auto", filter: "blur(0px)" }}
            exit={{ opacity: 0, height: 0, filter: "blur(10px)" }}
            transition={{ duration: 0.4, ease: easeSmooth }}
            id="mobile-navigation"
            className="border-t border-white/5 bg-brand-bg/90 backdrop-blur-2xl md:hidden"
          >
            <Container className="py-6">
              <div className="flex flex-col gap-5">
                {items.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.4, ease: easeSmooth }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "text-base font-medium transition hover:text-brand-accent",
                        isActive(link.href) ? "text-brand-accent" : "text-brand-muted"
                      )}
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.4, ease: easeSmooth }}
                >
                  <Link
                    href={ctaHref}
                    className="button-primary w-fit px-5 py-2.5"
                    onClick={() => setMenuOpen(false)}
                  >
                    {ctaLabel}
                  </Link>
                </motion.div>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
