import type { Metadata } from "next";
import PageIntro from "../../components/page-intro";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description: "Customer review information and feedback opportunities for QuadLearn.",
};

export default function CustomerReviewsPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="Customer experience" title="Your experience matters.">
        <p>
          We value clear, honest feedback from students and customers. Share
          your experience to help us improve our learning resources and service.
        </p>
      </PageIntro>
      <section className="section">
        <div className="container">
          <div className="review-grid">
            <article className="review-card">
              <span className="review-status">Feedback welcome</span>
              <blockquote>Tell us how NULearn helped with your exam preparation.</blockquote>
              <cite>Student learning experience</cite>
            </article>
            <article className="review-card">
              <span className="review-status">Feedback welcome</span>
              <blockquote>Share your experience with academic products and delivery.</blockquote>
              <cite>Customer service experience</cite>
            </article>
            <article className="review-card">
              <span className="review-status">Feedback welcome</span>
              <blockquote>Let us know what we can add or improve for your needs.</blockquote>
              <cite>Suggestions and ideas</cite>
            </article>
          </div>
          <div className="policy-callout" style={{ marginTop: 24 }}>
            <div>
              <h2>Share a review</h2>
              <p>Send your feedback to quadlearn.academia@gmail.com.</p>
            </div>
            <a className="button button-light" href="mailto:quadlearn.academia@gmail.com">Send feedback</a>
          </div>
        </div>
      </section>
    </main>
  );
}
