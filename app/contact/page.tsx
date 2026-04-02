import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with RJS Infra Advisory for land, property, project funding, and real estate investment consultation."
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact The Team"
        title="Start the conversation with a focused advisory brief."
        description="Share your requirement and the team will help you evaluate the opportunity, risk, and next step with more structure."
      />
      <ContactSection />
      <FaqSection />
    </>
  );
}
