import type { Metadata, Viewport } from "next";
import {
  Architects_Daughter,
  Caveat,
  Inter,
  Instrument_Serif,
} from "next/font/google";
import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";
import { SiteHeader } from "@/components/layout/site-header";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { person } from "@/lib/data/person";
import { SITE_URL } from "@/lib/site";
import { themeColors } from "@/lib/theme/colors";
import "./globals.css";

// Matches the Inter setup used on adrianabelarde.com: next/font/google Inter,
// weights 400-800, exposed as a CSS variable. Weights are deliberate: the
// album spine uses `font-light`, which must keep resolving to 400 rather
// than a true 300 from a variable font (see docs/shrike-1.8.0-analysis.md).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

// Only used by the album spine (below the fold), so no preload on every page.
const architects = Architects_Daughter({
  variable: "--font-architects",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

// Handwriting used by the margin note (matches akoder.xyz's Caveat);
// only rendered on the home page at xl widths, so no preload everywhere.
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

const siteTitle = person.name;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: person.name,
      url: SITE_URL,
      image: `${SITE_URL}/avatar-halftone.webp`,
      jobTitle: "Full Stack Developer",
      email: `mailto:${person.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Quezon",
        addressCountry: "PH",
      },
      sameAs: [
        "https://github.com/marrrkkk",
        "https://www.linkedin.com/in/marrrkkk/",
        "https://x.com/marrrkkk__",
      ],
      knowsAbout: [
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "Rust",
        "PostgreSQL",
        "Open Source",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: siteTitle,
      description: person.description,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteTitle,
    template: `%s · ${siteTitle}`,
  },
  description: person.description,
  applicationName: siteTitle,
  keywords: [
    "mark louie alvarez",
    "full stack developer",
    "typescript developer",
    "react developer",
    "next.js developer",
    "rust developer",
    "open source",
    "developer philippines",
  ],
  authors: [{ name: person.name, url: SITE_URL }],
  creator: person.name,
  publisher: person.name,
  category: "technology",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: siteTitle,
    description: person.description,
    url: "/",
    siteName: person.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/ogimage-v3.jpg",
        secureUrl: `${SITE_URL}/ogimage-v3.jpg`,
        width: 1200,
        height: 628,
        type: "image/jpeg",
        alt: `${person.name}: full stack developer from the philippines`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: person.description,
    images: ["/ogimage-v3.jpg"],
    creator: "@marrrkkk__",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: themeColors.light },
    { media: "(prefers-color-scheme: dark)", color: themeColors.dark },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${inter.variable} ${instrument.variable} ${architects.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-clip selection:bg-neutral-700 dark:selection:bg-neutral-300 dark:selection:text-black selection:text-white">
        <SmoothScroll>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <MotionConfig reducedMotion="user">
              <SiteHeader />
              {children}
            </MotionConfig>
          </ThemeProvider>
        </SmoothScroll>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
