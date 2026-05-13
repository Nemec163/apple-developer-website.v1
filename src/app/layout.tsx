import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif, JetBrains_Mono } from "next/font/google";

import { CONTACT_EMAIL } from "@/lib/contact";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://nmc.wtf";
const siteName = "NMC — Software, Mobile & AI Studio";
const siteDescription =
  "NMC is an independent software studio. We design, build and optimize web platforms, mobile apps, and AI automations for teams worldwide. 8 years of product engineering experience.";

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
    "mobile development",
    "AI automation",
    "SOC 2 technical audit",
    "security refactor",
    "business process automation",
    "IT consulting",
    "product engineering",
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
  themeColor: "#0a0a0a",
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
  sameAs: [] as string[],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: CONTACT_EMAIL,
      availableLanguage: [
        "English",
        "Russian",
        "Hebrew",
        "Spanish",
        "French",
        "German",
        "Italian",
        "Chinese",
        "Korean",
        "Japanese",
      ],
    },
  ],
  knowsAbout: [
    "Web applications",
    "Mobile applications",
    "AI automation",
    "AI software",
    "Business process automation",
    "SOC 2 technical audit",
    "Security refactoring",
    "IT consulting",
    "Product engineering",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${archivo.variable} ${instrumentSerif.variable} ${jetBrainsMono.variable}`}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
