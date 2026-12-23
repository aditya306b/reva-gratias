import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Terms of Use", description: "The terms that apply to the use of the Reva Gratias website.", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of use" lead="Sample terms for demonstration. Have counsel review before publishing." />
      <Container className="py-14 sm:py-20">
        <div className="prose-rg max-w-2xl">
          <h2>General information only</h2>
          <p>The content of this website, including articles and the yield calculator, is general information and not legal, tax, financial or investment advice. Please take advice specific to your circumstances before acting.</p>
          <h2>Calculator outputs</h2>
          <p>Results from the calculator are illustrative. They depend entirely on the assumptions entered and exclude taxes, fees and other costs that may apply.</p>
          <h2>Intellectual property</h2>
          <p>All content on this website is the property of Reva Gratias or its licensors. You may share links and short quotations with attribution.</p>
          <h2>Limitation</h2>
          <p>We make reasonable efforts to keep the website accurate and available, but provide it without warranty to the extent permitted by law.</p>
        </div>
      </Container>
    </>
  );
}
