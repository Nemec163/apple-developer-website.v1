import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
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
  colorScheme: "dark light",
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `
try {
  const theme = window.localStorage.getItem("nmc:tweak-theme");
  const color = window.localStorage.getItem("nmc:tweak-color");
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute("content", theme === "light" ? "#f5f5f7" : "#0a0a0a");
    });
  }
  if (/^#[0-9a-f]{6}$/i.test(color || "")) {
    const r = Number.parseInt(color.slice(1, 3), 16);
    const g = Number.parseInt(color.slice(3, 5), 16);
    const b = Number.parseInt(color.slice(5, 7), 16);
    const rgb = r + " " + g + " " + b;
    const canvasRgb = r + "," + g + "," + b;
    const isLight = theme === "light";
    const toLinear = (channel) => {
      const value = channel / 255;
      return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
    };
    const luminance = toLinear(r) * 0.2126 + toLinear(g) * 0.7152 + toLinear(b) * 0.0722;
    const cursorRgb = luminance < 0.08 ? "255 255 255" : rgb;
    const cursorLabel = (luminance < 0.08 || luminance > 0.45) ? "#0a0a0a" : "#f5f5f7";
    document.documentElement.style.setProperty("--tweak-source-rgb", rgb);
    document.documentElement.style.setProperty("--tweak-source-canvas-rgb", canvasRgb);
    document.documentElement.style.setProperty("--tweak-rgb", rgb);
    document.documentElement.style.setProperty("--tweak-canvas-rgb", canvasRgb);
    document.documentElement.style.setProperty("--fg", "rgb(" + rgb + ")");
    document.documentElement.style.setProperty("--fg-dim", "rgb(" + rgb + " / " + (isLight ? "0.64" : "0.58") + ")");
    document.documentElement.style.setProperty("--fg-faint", "rgb(" + rgb + " / " + (isLight ? "0.36" : "0.32") + ")");
    document.documentElement.style.setProperty("--line", "rgb(" + rgb + " / " + (isLight ? "0.16" : "0.12") + ")");
    document.documentElement.style.setProperty("--line-2", "rgb(" + rgb + " / " + (isLight ? "0.28" : "0.22") + ")");
    document.documentElement.style.setProperty("--accent", "rgb(" + rgb + ")");
    document.documentElement.style.setProperty("--cursor-rgb", cursorRgb);
    document.documentElement.style.setProperty("--cursor-label", cursorLabel);
  }
} catch (_) {}
`;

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
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className={`${archivo.variable} ${instrumentSerif.variable} ${jetBrainsMono.variable}`}>
        <Script
          id="tweak-theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
