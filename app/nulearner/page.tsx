import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "../../components/page-intro";

export const metadata: Metadata = {
  title: "NULearner",
  description:
    "NULearn is QuadLearn's mobile collection of National University Bangladesh previous-year exam questions and corresponding answers.",
};

const features = [
  ["01", "Previous-year questions", "A collection of past National University Bangladesh exam questions."],
  ["02", "Corresponding answers", "Questions are brought together with their corresponding answers."],
  ["03", "Mobile collection", "A mobile collection designed for students to carry learning materials with them."],
  ["04", "Exam-focused", "Previous-year exam materials are at the centre of NULearn."],
];

export default function NULearnerPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="Digital learning · NULearn" title="Previous-year exam materials, together.">
        <p>
          NULearn is QuadLearn’s mobile collection of previous-year National
          University Bangladesh exam questions and their corresponding answers.
          It brings this exam-focused material together in one repository.
        </p>
      </PageIntro>
      <section className="section section-green-wash">
        <div className="container product-layout">
          <div className="product-copy">
            <p className="eyebrow">Carry knowledge in your pocket</p>
            <h2>A question repository <em>for mobile.</em></h2>
            <p>
              NULearn centres on National University Bangladesh previous-year
              exam questions with answers, bringing exam-focused materials
              together in one repository.
            </p>
            <a
              className="button"
              href="https://www.facebook.com/nulearn"
              target="_blank"
              rel="noreferrer"
            >
              Visit NULearn on Facebook <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="product-note" aria-label="NULearn product summary">
            <div className="product-note-top"><span className="product-dot" /> NULearn</div>
            <p className="product-note-label">A mobile question-and-answer repository</p>
            <div className="product-note-item">
              <span>COLLECTION</span>
              <strong>Previous-year exam questions</strong>
            </div>
            <div className="product-note-item">
              <span>TOGETHER WITH</span>
              <strong>Corresponding answers</strong>
            </div>
            <p className="product-note-foot">For National University Bangladesh students</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">At a glance</p>
            <h2>What NULearn <em>brings together.</em></h2>
          </div>
          <div className="feature-grid">
            {features.map(([number, title, copy]) => (
              <article className="feature-card" key={number}>
                <span className="value-number">{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <div className="detail-banner">
            <div>
              <p className="eyebrow">Part of QuadLearn</p>
              <h2>Digital learning and physical essentials.</h2>
              <p>
                NULearn sits alongside QuadLearn’s academic e-commerce channel
                for books, pens, stationery and other student essentials.
              </p>
            </div>
            <Link className="button button-outline" href="/contact-us">Contact QuadLearn</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
