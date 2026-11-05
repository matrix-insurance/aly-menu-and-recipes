import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Questions about a recipe, a recipe request, or a correction? Send Aly's Menu and Recipes a message.",
  alternates: { canonical: "/contact/" },
};

export default function Contact() {
  return (
    <LegalPage title="Contact Us" href="/contact/" showDate={false}>
      <p className="lead">Have a question about a recipe, want to request one, or spotted a mistake? Send a message below and we will get back to you, usually within 2 business days.</p>
      <ul>
        <li><strong>Recipe questions:</strong> tell us which recipe and what happened, so we can help faster.</li>
        <li><strong>Corrections:</strong> if a time, temperature or measurement looks wrong, we review every report.</li>
        <li><strong>Privacy requests:</strong> choose &ldquo;Privacy request&rdquo; to ask about or delete data we hold about you.</li>
      </ul>
      <ContactForm />
    </LegalPage>
  );
}
