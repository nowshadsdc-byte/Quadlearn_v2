import type { Metadata } from "next";
import PageIntro from "../../components/page-intro";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms governing use of QuadLearn's website and services.",
};

export default function TermsConditionsPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="Website terms" title="Terms & Conditions.">
        <p>By using this website or placing an order, you agree to these terms.</p>
      </PageIntro>
      <section className="section">
        <div className="container policy-layout">
          <article className="policy-card">
            <p className="eyebrow">Services</p>
            <h2>Use of QuadLearn</h2>
            <p>Website content is provided for general information. Product availability, prices and service terms must be confirmed before an order is accepted.</p>
          </article>
          <article className="policy-card">
            <p className="eyebrow">Orders</p>
            <h2>Confirmation required</h2>
            <p>An order is confirmed only after QuadLearn verifies the item, delivery details and payment arrangement with you.</p>
          </article>
          <article className="policy-card">
            <p className="eyebrow">Responsible use</p>
            <h2>Website conduct</h2>
            <p>You may not misuse the website, attempt unauthorized access, interfere with service availability or reproduce protected material without permission.</p>
          </article>
          <article className="policy-card">
            <p className="eyebrow">Updates</p>
            <h2>Policy changes</h2>
            <p>These terms may be updated to reflect changes in our services or legal requirements. The current version applies from publication on this page.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
