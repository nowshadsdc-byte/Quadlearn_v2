import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "../../components/page-intro";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about QuadLearn's mission, vision, values and partnership leadership.",
};

const values = [
  ["01", "Student focus", "We put students and their academic needs at the centre of our work."],
  ["02", "Accessibility", "We aim to make exam-focused learning materials and study essentials easier to access."],
  ["03", "Reliability", "We value dependable support and materials students can count on."],
  ["04", "Integrity", "We act with honesty and take our responsibilities as a registered firm seriously."],
  ["05", "Continuous improvement", "We keep improving how we support students as their needs change."],
];

export default function AboutUsPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="Why QuadLearn exists" title="Our mission and vision">
        <p>
          QuadLearn is a Bangladesh-based student-focused EdTech and academic
          e-commerce partnership firm. We connect a mobile repository of
          previous-year exam questions and answers with physical academic
          essentials.
        </p>
      </PageIntro>
      <section className="section">
        <div className="container">
          <div className="mission-grid">
            <article className="mission-card mission-primary">
              <p className="eyebrow">Our mission</p>
              <h2>Make exam-focused learning materials easier to access.</h2>
              <p>
                Through NULearn and our academic e-commerce channel, we connect
                students with learning materials and essential academic
                supplies.
              </p>
            </article>
            <article className="mission-card mission-secondary">
              <p className="eyebrow">Our vision</p>
              <h2>Become a trusted, accessible academic support platform.</h2>
              <p>
                Our vision is to support National University students across
                Bangladesh with an accessible academic support platform.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section section-pale">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">How we work</p>
            <h2>Five values. <em>One student focus.</em></h2>
            <p className="intro">
              These values guide our work across NULearn and our academic
              e-commerce offering.
            </p>
          </div>
          <div className="values-grid">
            {values.map(([number, title, copy]) => (
              <article className="value-card" key={number}>
                <span className="value-number">{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Partnership leadership</p>
            <h2>Led by three partners.</h2>
            <p className="intro">
              QuadLearn is led by its managing partner and two partners.
            </p>
          </div>
          <div className="team-grid">
            <article className="team-card team-lead">
              <span className="team-initials">MK</span>
              <div><h3>Md. Kamal Hossain</h3><p>Managing Partner</p></div>
            </article>
            <article className="team-card">
              <span className="team-initials">OT</span>
              <div><h3>Onika Tahshin</h3><p>Partner</p></div>
            </article>
            <article className="team-card">
              <span className="team-initials">JB</span>
              <div><h3>Joyanta Biswas</h3><p>Partner</p></div>
            </article>
          </div>
          <div className="section-end-link">
            <Link className="text-link" href="/company-info">
              View company information <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
