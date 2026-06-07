import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Dancing_Script } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const script = Dancing_Script({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-script",
  display: "swap",
});

const siteUrl = "https://white-sidibousaid.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "White — A quiet place above the sea of Sidi Bou Said",
    template: "%s · White Sidi Bou Said",
  },
  description: site.description,
  keywords: [
    "White Sidi Bou Said",
    "café Sidi Bou Said",
    "coffee house Tunisia",
    "brunch Sidi Bou Said",
    "restaurant Sidi Bou Said",
    "Tunisia café",
    "Mediterranean café",
  ],
  authors: [{ name: "White — Coffee House & Restaurant" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en",
    url: siteUrl,
    siteName: "White — Sidi Bou Said",
    title: "White — A quiet place above the sea of Sidi Bou Said",
    description: site.description,
    images: [
      {
        url: "/images/architecture.png",
        width: 1200,
        height: 1500,
        alt: "White — the house above the sea in Sidi Bou Said",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "White — Sidi Bou Said",
    description: site.description,
    images: ["/images/architecture.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

// Structured data for rich search results.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "White — Coffee House & Restaurant",
  description: site.description,
  image: `${siteUrl}/images/architecture.png`,
  servesCuisine: ["Café", "Brunch", "Mediterranean"],
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sidi Bou Said",
    addressRegion: "Tunis",
    addressCountry: "TN",
  },
  url: siteUrl,
  sameAs: [site.social.instagram],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${script.variable}`}
    >
      <body className="font-sans antialiased bg-white text-graphite">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
