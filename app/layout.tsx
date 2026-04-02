import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { site } from "@/lib/site";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/providers/motion-provider";

const headingFont = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading"
});

const bodyFont = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "RJS Infra Advisory | Trusted Real Estate Advisory",
    template: "%s | RJS Infra Advisory"
  },
  description: site.description,
  keywords: [
    "real estate advisory Hyderabad",
    "land investment advisory Telangana",
    "villa plots advisory",
    "residential property consultant India",
    "project funding real estate",
    "legal verified property investment"
  ],
  openGraph: {
    title: "RJS Infra Advisory",
    description: site.description,
    url: site.url,
    siteName: "RJS Infra Advisory",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "RJS Infra Advisory",
    description: site.description
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    description: site.description,
    areaServed: ["Hyderabad", "Telangana", "Andhra Pradesh", "Mumbai"]
  };

  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body className="font-[var(--font-body)]">
        <MotionProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          />
          <style>{`
            h1, h2, h3, h4, h5, h6 { font-family: var(--font-heading); }
          `}</style>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
