import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource/gloock/400.css";
import "@fontsource-variable/instrument-sans/index.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { CookieConsent } from "@/components/CookieConsent";
import { PinterestFollow } from "@/components/PinterestFollow";
import { MonetagLoader } from "@/components/MonetagLoader";
import { SelectToSpeak } from "@/components/SelectToSpeak";

// Google Consent Mode v2: everything denied until the visitor chooses.
const consentDefaults = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",functionality_storage:"granted",security_storage:"granted",wait_for_update:500});gtag("set","ads_data_redaction",true);`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Recipes and Restaurant Menus`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, locale: site.locale, type: "website" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  verification: { google: site.gscVerification, ...(site.pinterestVerify ? { other: { "p:domain_verify": site.pinterestVerify } } : {}) },
  other: { monetag: site.monetagVerify },
};

export const viewport: Viewport = { themeColor: "#FBF7F0", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="dns-prefetch" href="https://nap5k.com" />
        <script dangerouslySetInnerHTML={{ __html: consentDefaults }} />
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CookieConsent />
        <SelectToSpeak />
        <PinterestFollow />
        <MonetagLoader />
        {/* Google Analytics 4. Consent Mode defaults (in <head>) run first, so no analytics cookies are set until the visitor accepts. */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.ga4Id}`} strategy="afterInteractive" />
        <Script id="ga4-config" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${site.ga4Id}');`}
        </Script>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: site.name,
            url: site.url,
            publisher: { "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/logo.svg` },
          }}
        />
      </body>
    </html>
  );
}
