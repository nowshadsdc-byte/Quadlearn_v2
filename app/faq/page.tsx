import type { Metadata } from "next";
import PageIntro from "../../components/page-intro";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about QuadLearn, NULearn and academic essentials.",
};

const faqs = [
  ["What is QuadLearn?", "QuadLearn is a Bangladesh-based EdTech and academic e-commerce partnership firm supporting National University students."],
  ["What is NULearn?", "NULearn is QuadLearn's mobile collection of National University previous-year exam questions and corresponding answers."],
  ["Do you deliver physical products?", "Availability and delivery depend on the item and destination. Contact us before ordering for the latest stock and delivery details."],
  ["How can I place an order?", "Contact QuadLearn through the website form, phone or email with the product name and quantity you need."],
  ["How long does delivery take?", "Delivery time varies by location and courier status. Our team confirms an estimated timeframe when your order is accepted."],
  ["How can I request a refund?", "Send your order details and reason to quadlearn.academia@gmail.com or call +880 1911-115861 for assistance."],
];

export default function FAQPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="Help centre" title="Frequently asked questions.">
        <p>Find quick answers about QuadLearn, NULearn, orders and customer support.</p>
      </PageIntro>
      <section className="section">
        <div className="container narrow faq-list">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <div className="faq-answer"><p>{answer}</p></div>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
