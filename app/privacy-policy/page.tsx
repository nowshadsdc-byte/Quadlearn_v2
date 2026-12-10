import type { Metadata } from "next";
import PageIntro from "../../components/page-intro";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How QuadLearn collects, uses and protects customer information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="Your information" title="Privacy Policy.">
        <p>We aim to collect only information needed to provide QuadLearn services and respond to customer requests.</p>
      </PageIntro>
      <section className="section">
        <div className="container policy-layout">
          <article className="policy-card">
            <p className="eyebrow">Information we may collect</p>
            <h2>Details you provide</h2>
            <p>We may collect your name, email address, phone number, delivery details and order-related information when you contact us or place an inquiry.</p>
          </article>
          <article className="policy-card">
            <p className="eyebrow">How it is used</p>
            <h2>Purpose of processing</h2>
            <p>Information is used to respond to requests, confirm orders, arrange delivery, provide support and improve our services.</p>
          </article>
          <article className="policy-card">
            <p className="eyebrow">Sharing</p>
            <h2>Limited access</h2>
            <p>We share information only where necessary to complete a request, comply with law or work with a service provider that supports our operations.</p>
          </article>
          <article className="policy-card">
            <p className="eyebrow">Choices and contact</p>
            <h2>Your questions</h2>
            <p>To ask about or request correction of your information, email quadlearn.academia@gmail.com or call +880 1911-115861.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
