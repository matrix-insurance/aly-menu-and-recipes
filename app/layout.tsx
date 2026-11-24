import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { site, socials } from "@/lib/site";
import { CookieConsent } from "@/components/CookieConsent";
import { PinterestFollow } from "@/components/PinterestFollow";
import PreferredSource from "@/components/PreferredSource";
import { MonetagLoader } from "@/components/MonetagLoader";
import { SelectToSpeak } from "@/components/SelectToSpeak";

// Self-hosted fonts through next/font: preloaded, font-display swap and a
// size-matched fallback, so text paints right away without layout shift.
const gloock = localFont({ src: "./fonts/gloock-latin-400-normal.woff2", weight: "400", display: "swap", variable: "--font-gloock", fallback: ["Georgia", "serif"] });
const instrument = localFont({ src: "./fonts/instrument-sans-latin-wght-normal.woff2", weight: "400 700", display: "swap", variable: "--font-instrument", fallback: ["system-ui", "Arial", "sans-serif"] });

// Google Consent Mode v2: everything denied until the visitor chooses.
const consentDefaults = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",functionality_storage:"granted",security_storage:"granted",wait_for_update:500});gtag("set","ads_data_redaction",true);`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Recipes and Restaurant Menus`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, locale: site.locale, type: "website" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  verification: { google: site.gscVerification, yandex: site.yandexVerify, ...(site.pinterestVerify ? { other: { "p:domain_verify": site.pinterestVerify } } : {}) },
  other: { monetag: site.monetagVerify },
};

export const viewport: Viewport = { themeColor: "#FBF7F0", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gloock.variable} ${instrument.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://nap5k.com" />
        <script dangerouslySetInnerHTML={{ __html: consentDefaults }} />
        {/* Google AdSense. Loads after the Consent Mode defaults above. */}
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3075587385746723" crossOrigin="anonymous" />
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CookieConsent />
        <SelectToSpeak />
        <PinterestFollow />
        <PreferredSource side="left" />
        <MonetagLoader />
        {/* Google Analytics 4. Consent Mode defaults (in <head>) run first, so no analytics cookies are set until the visitor accepts. */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.ga4Id}`} strategy="lazyOnload" />
        <Script id="ga4-config" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${site.ga4Id}');`}
        </Script>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: site.name,
            url: site.url,
            publisher: { "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/logo.svg`, sameAs: socials.map((s) => s.url) },
          }}
        />
      </body>
    </html>
  );
}
