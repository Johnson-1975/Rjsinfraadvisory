import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { site } from "@/lib/site";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/providers/motion-provider";
import { CursorGlow } from "@/components/ui/cursor-glow";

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
      <body className="font-body">
        <div className="bg-mesh-container">
          <div className="mesh-blob h-[600px] w-[600px] bg-brand-accent/20 -top-[10%] -left-[10%]" />
          <div className="mesh-blob h-[500px] w-[500px] bg-brand-cyan/20 top-[60%] -right-[5%]" />
          <div className="mesh-blob h-[400px] w-[400px] bg-brand-accent/15 top-[20%] left-[40%]" />
        </div>
        <div className="noise-overlay" />
        
        <MotionProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          />
          <Navbar />
          <main className="relative z-0">{children}</main>
          <Footer />
          <CursorGlow />
        </MotionProvider>
      </body>
    </html>
  );
}
