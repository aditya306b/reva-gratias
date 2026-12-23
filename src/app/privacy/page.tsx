import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Reva Gratias collects, uses and protects personal information.", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" lead="Sample policy text for demonstration. Have counsel review before publishing." />
      <Container className="py-14 sm:py-20">
        <div className="prose-rg max-w-2xl">
          <h2>What we collect</h2>
          <p>We collect the details you give us when you contact us or subscribe to our newsletter: your name, email address, company and message. We also collect basic, anonymous usage data to improve this website.</p>
          <h2>How we use it</h2>
          <ul><li>To respond to your enquiry.</li><li>To send The Reva Letter, if you subscribed. You can unsubscribe at any time.</li><li>To maintain and improve our website and services.</li></ul>
          <h2>Sharing</h2>
          <p>We do not sell personal information. We share it only with service providers who help us run the website and communications, under confidentiality terms, or when the law requires.</p>
          <h2>Your rights</h2>
          <p>You may ask to access, correct or delete your information at any time by writing to {site.email}.</p>
        </div>
      </Container>
    </>
  );
}
