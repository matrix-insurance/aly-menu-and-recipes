import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your information, including cookies and Google AdSense advertising.`,
  alternates: { canonical: "/privacy-policy/" },
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" href="/privacy-policy/">
      <p>This Privacy Policy explains how {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;), available at {site.domain}, collects, uses and shares information when you visit the website. By using the site you agree to this policy.</p>

      <h2>Information we collect</h2>
      <p><strong>Information you give us.</strong> When you use our contact form we receive your name, email address and message. We use this only to reply to you.</p>
      <p><strong>Information collected automatically.</strong> Like most websites, our hosting provider and partners automatically receive standard technical data such as your IP address, browser type, device type, referring page, pages visited and the date and time of your visit. This helps us keep the site secure and working.</p>
      <p><strong>Cookies and similar technologies.</strong> We and our partners use cookies, as described in our <Link href="/cookie-policy/">Cookie Policy</Link>. Non-essential cookies are only set after you accept them in our cookie banner.</p>

      <h2>How we use information</h2>
      <ul>
        <li>To run, maintain and improve the website and its recipes</li>
        <li>To answer messages sent through the contact form</li>
        <li>To show advertising that helps keep the recipes free</li>
        <li>To understand which recipes are popular, in aggregate</li>
        <li>To protect the site against spam, fraud and abuse</li>
      </ul>
      <p>We do not sell your personal information for money.</p>

      <h2>Advertising</h2>
      <p>We also work with the advertising network Monetag. Its ad script, and any cookies or similar technologies it uses, load only after you choose &ldquo;Accept all&rdquo; in our cookie banner. See <a href="https://monetag.com/privacy-policy/" rel="nofollow noopener" target="_blank">Monetag&rsquo;s privacy policy</a> for how it handles data.</p>
      <h3>Google AdSense</h3>
      <p>We use Google AdSense to show ads. Google, as a third-party vendor, uses cookies to serve ads on this site. Google&rsquo;s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and other sites on the internet.</p>
      <p>You can opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" rel="nofollow noopener" target="_blank">Google Ads Settings</a>. You can also opt out of some third-party vendors&rsquo; use of cookies for personalized advertising at <a href="https://www.aboutads.info/choices/" rel="nofollow noopener" target="_blank">aboutads.info</a>. To learn how Google uses information from sites that use its services, see <a href="https://policies.google.com/technologies/partner-sites" rel="nofollow noopener" target="_blank">How Google uses information from sites or apps that use our services</a>.</p>
      <p>Other third-party vendors and ad networks may also use cookies or web beacons to serve ads. Their use of information is governed by their own privacy policies.</p>

      <h2>Affiliate links</h2>
      <p>Some links on this site are affiliate links, including links to Amazon. If you click one, the retailer may set a cookie to record that you came from our site. See our <Link href="/affiliate-disclosure/">Affiliate Disclosure</Link>.</p>

      <h2>Third-party services we use</h2>
      <ul>
        <li><strong>Vercel</strong> to host the website</li>
        <li><strong>Google AdSense</strong> for advertising</li>
        <li><strong>Monetag</strong> for advertising, loaded only if you choose &ldquo;Accept all&rdquo;</li>
        <li><strong>FormSubmit</strong> to deliver contact form messages to our inbox</li>
        <li><strong>Pinterest</strong> when you choose to save a recipe with the Pinterest button</li>
        <li><strong>Amazon Associates</strong> for product affiliate links</li>
      </ul>

      <h2>Your choices and rights</h2>
      <p>You can change your cookie choice at any time using the &ldquo;Cookie settings&rdquo; link in the footer, and you can block or delete cookies in your browser settings.</p>
      <p><strong>California residents (CCPA/CPRA)</strong> may request to know, correct or delete the personal information we hold and may opt out of the &ldquo;sharing&rdquo; of personal information for cross-context behavioral advertising by choosing &ldquo;Necessary only&rdquo; in our cookie settings. We will not discriminate against you for using these rights.</p>
      <p><strong>Visitors in the EEA, UK and Switzerland (GDPR)</strong> have the right to access, correct, delete, restrict or object to the processing of their personal data, and to withdraw consent at any time. Our legal bases are consent (for advertising and analytics cookies), legitimate interests (for site security and operation) and your request (for replying to messages). You may also complain to your local data protection authority.</p>
      <p>To make any request, use our <Link href="/contact/">contact form</Link> and choose &ldquo;Privacy request&rdquo;.</p>

      <h2>Data retention and security</h2>
      <p>We keep contact messages only as long as needed to answer them and for our records, then delete them. We use reasonable safeguards, including HTTPS encryption, but no method of transmission over the internet is completely secure.</p>

      <h2>Children&rsquo;s privacy</h2>
      <p>This site is intended for a general audience and is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has sent us information, contact us and we will delete it.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The &ldquo;Last updated&rdquo; date at the top shows when it was last changed.</p>

      <h2>Contact</h2>
      <p>Questions about this policy can be sent through our <Link href="/contact/">contact form</Link> or by mail:</p>
      <address>{site.name}<br />{site.mailingAddress}</address>
    </LegalPage>
  );
}
