# RJS Infra Advisory Website System

A premium, animated website system for `RJS Infra Advisory` built with `Next.js`, `Tailwind CSS`, and `Framer Motion`.

## What Is Included

- Design system with reusable UI primitives
- Conversion-focused page templates and content sections
- Centralized content model based on the company profile
- Shared motion system for premium but restrained animation
- SEO-ready routing, metadata, sitemap, and structured data
- Responsive dark theme with neon green accents

## Delivery Walkthrough

1. Design system:
   Dark premium visual language, neon action color, technical heading typography, and tokenized Tailwind styles.
2. UI templates:
   Hero, audience segmentation, service outcomes, process timeline, proof, FAQ, and contact capture templates.
3. Content system:
   Company profile, services, trust indicators, FAQs, locations, and leadership content live in `lib/site.ts`.
4. Animation system:
   Shared easing and reveal patterns in `lib/motion.ts`, route transitions in `app/template.tsx`, and reduced-motion support through the motion provider.
5. Component library:
   Typed reusable primitives in `components/ui` plus layout shells in `components/layout`.
6. Implementation:
   Next.js App Router for routes, Tailwind CSS for styling, and Framer Motion for interaction and page choreography.

## Routes

- `/` Home
- `/about` About
- `/services` Services
- `/contact` Contact
- `/design-system` Component library reference
- `/website-system` Full website system documentation

## Project Structure

```text
app/
  about/page.tsx
  contact/page.tsx
  design-system/page.tsx
  services/page.tsx
  website-system/page.tsx
  globals.css
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts
components/
  layout/
    footer.tsx
    navbar.tsx
  sections/
    audience-section.tsx
    cta-banner.tsx
    faq-section.tsx
    hero-section.tsx
    leadership-section.tsx
    process-section.tsx
    services-section.tsx
    stats-section.tsx
    testimonials-section.tsx
    trust-strip-section.tsx
  ui/
    animated-heading.tsx
    animated-reveal.tsx
    button.tsx
    card.tsx
    section-wrapper.tsx
    stats-counter.tsx
lib/
  motion.ts
  site.ts
```

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

## Production

```bash
npm run build
npm run start
```

Production build verification was completed successfully on April 2, 2026.
