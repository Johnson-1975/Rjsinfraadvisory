import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { site } from "@/lib/site";

const HeroSection = dynamic(
  () => import("@/components/sections/hero-section").then((mod) => mod.HeroSection)
);
const TrustStripSection = dynamic(
  () =>
    import("@/components/sections/trust-strip-section").then(
      (mod) => mod.TrustStripSection
    )
);
const AudienceSection = dynamic(
  () =>
    import("@/components/sections/audience-section").then((mod) => mod.AudienceSection)
);
const ServicesSection = dynamic(
  () =>
    import("@/components/sections/services-section").then((mod) => mod.ServicesSection)
);
const ProcessSection = dynamic(
  () =>
    import("@/components/sections/process-section").then((mod) => mod.ProcessSection)
);
const StatsSection = dynamic(
  () => import("@/components/sections/stats-section").then((mod) => mod.StatsSection)
);
const TestimonialsSection = dynamic(
  () =>
    import("@/components/sections/testimonials-section").then(
      (mod) => mod.TestimonialsSection
    )
);
const LeadershipSection = dynamic(
  () =>
    import("@/components/sections/leadership-section").then(
      (mod) => mod.LeadershipSection
    )
);
const FaqSection = dynamic(
  () => import("@/components/sections/faq-section").then((mod) => mod.FaqSection)
);
const ContactSection = dynamic(
  () => import("@/components/sections/contact-section").then((mod) => mod.ContactSection)
);
const CtaBanner = dynamic(
  () => import("@/components/sections/cta-banner").then((mod) => mod.CtaBanner)
);

export const metadata: Metadata = {
  title: "Trusted Real Estate Advisory",
  description: site.description
};

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: site.name,
    description: site.description,
    url: site.url,
    areaServed: ["Hyderabad", "Telangana", "Andhra Pradesh", "Mumbai"],
    serviceType: [
      "Land Procurement",
      "Villa Plots Advisory",
      "Residential Property Advisory",
      "Investment Advisory",
      "Dispute Resolution",
      "Project Funding"
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HeroSection />
      <TrustStripSection />
      <AudienceSection />
      <ServicesSection />
      <ProcessSection />
      <StatsSection />
      <TestimonialsSection />
      <LeadershipSection />
      <FaqSection />
      <ContactSection />
      <CtaBanner />
    </>
  );
}
