import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif } from "next/font/google";
import { site } from "@/data/site";
import Providers from "@/components/Providers";
import "./globals.css";

// Two font families only: Inter Tight (display + body) and Instrument Serif (italic accents).
const display = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const title = `${site.name} | ${site.tagline}`;
const description = `${site.positioning}. Interior design, décor, renovation and end-to-end execution by ${site.name}. Get a free quote.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  keywords: [
    "interior designer",
    "interior design",
    "modular kitchen",
    "home renovation",
    "turnkey interiors",
    site.city,
    "REKHA Interiors",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description,
    locale: "en_IN",
    // TODO: add /public/og.jpg (1200x630) and uncomment
    // images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F0EAE4",
  width: "device-width",
  initialScale: 1,
};

// Structured data for local SEO. Update address, phone and geo before launch.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.name,
  description,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  slogan: site.tagline,
  areaServed: site.city,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "IN" },
  sameAs: [site.instagram.url],
  makesOffer: [
    "Residential Interiors",
    "Commercial Interiors",
    "Modular Kitchen & Wardrobes",
    "Renovation",
    "Décor & Styling",
    "Turnkey Execution",
  ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable}`}>
      <body>
        {/* If JavaScript is off, make sure hidden-until-animated content is still readable. */}
        <noscript>
          <style>{`.fx-hide{opacity:1!important}.reveal-inner{transform:none!important}[role=status][aria-label=Loading]{display:none!important}`}</style>
        </noscript>

        <a
          href="#main"
          className="sr-only z-[110] bg-brown px-4 py-3 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>

        <Providers>{children}</Providers>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
