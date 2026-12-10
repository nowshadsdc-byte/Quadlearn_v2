import type { Metadata } from "next";
import PageIntro from "../../components/page-intro";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description: "QuadLearn's return, replacement and refund policy information.",
};

export default function ReturnRefundPolicyPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="Returns and refunds" title="Return & Refund Policy.">
        <p>We review return and refund requests fairly and promptly.</p>
      </PageIntro>
      <section className="section">
        <div className="container policy-layout">
          <article className="policy-card">
            <p className="eyebrow">How to request</p>
            <h2>Contact us promptly</h2>
            <p>Notify QuadLearn within a reasonable period after receiving an order. Include the order number, item name, issue and supporting photographs where relevant.</p>
          </article>
          <article className="policy-card">
            <p className="eyebrow">Eligible issues</p>
            <h2>When a return may apply</h2>
            <ul>
              <li>The wrong item was delivered.</li>
              <li>The item arrived damaged or defective.</li>
              <li>A listed item was not supplied as confirmed.</li>
            </ul>
          </article>
          <article className="policy-card">
            <p className="eyebrow">Not eligible</p>
            <h2>Common exclusions</h2>
            <p>Opened, used or damaged digital/physical items may not qualify for return unless there is a verified product defect. Change-of-mind returns depend on the product and are confirmed before purchase.</p>
          </article>
          <article className="policy-card">
            <p className="eyebrow">Resolution</p>
            <h2>Replacement or refund</h2>
            <p>Approved resolutions may include replacement, store credit or refund. Refund timing depends on the payment provider and is communicated after approval.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
