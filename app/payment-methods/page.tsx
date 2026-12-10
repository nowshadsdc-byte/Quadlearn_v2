import type { Metadata } from "next";
import PageIntro from "../../components/page-intro";

export const metadata: Metadata = {
  title: "Payment Methods",
  description: "Accepted payment methods and order payment guidance for QuadLearn.",
};

export default function PaymentMethodsPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="Secure checkout" title="Payment methods.">
        <p>Payment options are confirmed individually with each order before purchase.</p>
      </PageIntro>
      <section className="section">
        <div className="container payment-grid">
          <article className="payment-card">
            <p className="eyebrow">Digital wallet</p>
            <h2>Mobile banking</h2>
            <p>Available mobile banking channels are shared by our team after order confirmation.</p>
          </article>
          <article className="payment-card">
            <p className="eyebrow">Bank transfer</p>
            <h2>Direct transfer</h2>
            <p>Bank account details are provided only through an official QuadLearn communication channel.</p>
          </article>
          <article className="payment-card">
            <p className="eyebrow">Cash</p>
            <h2>Cash on delivery</h2>
            <p>Cash on delivery may be available for eligible areas and products. Availability is confirmed before dispatch.</p>
          </article>
        </div>
        <div className="container">
          <div className="policy-callout" style={{ marginTop: 24 }}>
            <div>
              <h2>Payment questions?</h2>
              <p>Contact our team before sending funds to confirm the amount and recipient.</p>
            </div>
            <a className="button button-light" href="/contact-us">Contact us</a>
          </div>
        </div>
      </section>
    </main>
  );
}
