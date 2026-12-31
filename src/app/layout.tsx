import type { Metadata } from "next";
import { Figtree, JetBrains_Mono } from "next/font/google";

import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";
import { SITE, SITE_URL } from "@/lib/site";
import { buildJsonLd } from "@/lib/jsonld";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

/**
 * Applies a saved dark theme before first paint, so those readers never see a
 * light flash. Only the exact value "dark" has any effect.
 */
const THEME_SCRIPT = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.mode="dark"}catch(e){}`;

/**
 * SECURITY NOTE: metadata is built from the static config in lib/site.ts —
 * never from user input or query parameters. That prevents meta-tag injection
 * and open-redirect via og:url. Response security headers (CSP, HSTS, and
 * friends) are set in next.config.ts.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // The name leads so the page is findable by it; the role gives search and
  // social results something to match on.
  title: `${SITE.name} | ${SITE.role}`,
  description: SITE.description,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  keywords: [
    "cybersecurity engineer",
    "security engineer",
    "identity and access management",
    "vulnerability management",
    "SOC analyst",
    "cloud security",
    "GRC",
    "Rapid7 InsightVM",
    "zero trust",
    SITE.name,
  ],
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  // Without these, sharing the URL on LinkedIn or Slack renders a bare link
  // with no title, description, or preview card.
  openGraph: {
    type: "profile",
    siteName: `${SITE.name} | Security Portfolio`,
    title: `${SITE.name} | ${SITE.role}`,
    description: SITE.description,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | ${SITE.role}`,
    description: SITE.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  /*
   * Both dangerouslySetInnerHTML uses in the codebase are in this file.
   * THEME_SCRIPT is a constant. This one is safe by construction: buildJsonLd() returns a static object assembled from the
   * data layer, with no user input anywhere in it. Escaping `<` to its
   * unicode form is belt-and-braces: it stops any future string that happened
   * to contain a closing script tag from breaking out of this one.
   *
   * The CSP in next.config.ts already allows 'unsafe-inline' for script-src
   * (the App Router inlines the RSC flight payload), so this needs no header
   * change. It is not executable script; type="application/ld+json" is data.
   */
  const jsonLd = JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c");

  return (
    // THEME_SCRIPT can change data-mode before React hydrates, hence the suppression.
    <html lang="en" data-mode="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
      </head>
      <body
        className={`${figtree.variable} ${jetbrainsMono.variable} flex min-h-dvh flex-col bg-background text-foreground-2 antialiased print:block`}
      >
        {/* Skip-to-content link for keyboard and screen reader users (WCAG 2.4.1) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent-solid focus:px-4 focus:py-2 focus:text-white focus:outline-none"
        >
          Skip to main content
        </a>
        {/* The header and footer hide themselves in print, so /resume prints clean.
            No wrapper here: it would stop the sticky header from sticking. */}
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
