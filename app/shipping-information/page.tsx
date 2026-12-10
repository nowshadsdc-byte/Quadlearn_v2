import type { Metadata } from "next";
import PageIntro from "../../components/page-intro";

export const metadata: Metadata = {
  title: "Shipping Information",
  description: "Shipping areas, processing and delivery information for QuadLearn orders.",
};

export default function ShippingInformationPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="Delivery" title="Shipping information.">
        <p>Product availability and delivery details are confirmed when an order is placed.</p>
      </PageIntro>
      <section className="section">
        <div className="container policy-layout">
          <article className="policy-card">
            <p className="eyebrow">Coverage</p>
            <h2>Delivery areas</h2>
            <p>We currently handle orders from Bangladesh. Availability outside Bangladesh should be confirmed with our team before payment.</p>
          </article>
          <article className="policy-card">
            <p className="eyebrow">Processing</p>
            <h2>Order confirmation</h2>
            <p>After you share an order request, we confirm stock, the final amount, delivery address and estimated delivery date.</p>
          </article>
          <article className="policy-card">
            <p className="eyebrow">Timing</p>
            <h2>Delivery estimates</h2>
            <p>Delivery timing depends on location, courier service and availability. The team provides an estimate with each confirmed order.</p>
          </article>
          <article className="policy-card">
            <p className="eyebrow">Charges</p>
            <h2>Shipping fees</h2>
            <p>Shipping fees, if applicable, are stated before you make payment. No additional fee is added after confirmation without your approval.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
