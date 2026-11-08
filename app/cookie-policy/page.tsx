import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { CookieSettingsLink } from "@/components/CookieConsent";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `What cookies ${site.name} uses, why, and how to change your choice.`,
  alternates: { canonical: "/cookie-policy/" },
};

export default function CookiePolicy() {
  return (
    <LegalPage title="Cookie Policy" href="/cookie-policy/">
      <p>Cookies are small text files stored on your device when you visit a website. This page explains which cookies and similar technologies {site.name} uses and how you can control them.</p>

      <h2>Types of cookies we use</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">Type</th><th scope="col">Purpose</th><th scope="col">Set by</th></tr></thead>
          <tbody>
            <tr><td>Strictly necessary</td><td>Remember your cookie choice and keep the site secure. These cannot be switched off.</td><td>{site.domain}</td></tr>
            <tr><td>Advertising</td><td>Show ads, limit how often you see the same ad, measure ad performance and, if you allow it, show personalized ads.</td><td>Google AdSense and its partners; Monetag (only after &ldquo;Accept all&rdquo;)</td></tr>
            <tr><td>Analytics</td><td>Count visits and see which recipes are popular, in aggregate.</td><td>Analytics provider, only after consent</td></tr>
            <tr><td>Affiliate</td><td>Record that you arrived at a retailer from our link.</td><td>Amazon, set on their site</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Your choice</h2>
      <p>When you first visit, a banner asks whether to accept all cookies or only the necessary ones. Until you choose, advertising and analytics storage stays off (we use Google Consent Mode). If you choose &ldquo;Necessary only&rdquo;, Google may still show non-personalized ads that do not use cookies for personalization.</p>
      <p>You can change your choice any time: <CookieSettingsLinkInline /></p>

      <h2>Browser controls</h2>
      <p>Most browsers let you block or delete cookies in their settings. Blocking all cookies may stop some parts of the site from working. To opt out of personalized Google ads, visit <a href="https://www.google.com/settings/ads" rel="nofollow noopener" target="_blank">Google Ads Settings</a>.</p>

      <p>For more about how we handle data, read our <Link href="/privacy-policy/">Privacy Policy</Link>.</p>
    </LegalPage>
  );
}

function CookieSettingsLinkInline() {
  return <span className="inline-cookie"><CookieSettingsLink /></span>;
}
