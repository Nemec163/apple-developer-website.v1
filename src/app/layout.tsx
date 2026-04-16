import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";

import { CONTACT_EMAIL } from "@/lib/contact";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://nmc.wtf";
const siteName = "NMC — Software Development Studio";
const siteDescription =
  "NMC is an independent software development studio building modern web platforms, mobile applications, backend systems, and AI-powered software for digital products and business workflows.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: "%s · NMC",
  },
  description: siteDescription,
  applicationName: "NMC",
  authors: [{ name: "Aleksandr Nemkov", url: siteUrl }],
  creator: "Aleksandr Nemkov",
  publisher: "NMC",
  keywords: [
    "NMC",
    "software studio",
    "web development",
    "mobile applications",
    "AI integrations",
    "backend systems",
    "Next.js studio",
    "Aleksandr Nemkov",
  ],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title: siteName,
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    creator: "@nmc",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0b0b0c",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NMC",
  legalName: "Aleksandr Nemkov, IE",
  url: siteUrl,
  email: CONTACT_EMAIL,
  description: siteDescription,
  foundingDate: "2023",
  duns: "933914875",
  founder: {
    "@type": "Person",
    name: "Aleksandr Nemkov",
    jobTitle: "Founder & Software Engineer",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "N 31g, floor 0, office space N3, Meskheti str.",
    addressLocality: "Borjomi",
    addressRegion: "SJ",
    postalCode: "1200",
    addressCountry: "GE",
  },
  sameAs: [] as string[],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: CONTACT_EMAIL,
      availableLanguage: ["English"],
    },
  ],
  knowsAbout: [
    "Web development",
    "Mobile applications",
    "Backend systems",
    "AI integrations",
    "Managed mobile app distribution",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${geist.variable} ${geistMono.variable}`}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
