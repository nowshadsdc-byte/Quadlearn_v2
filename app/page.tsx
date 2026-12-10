import Image from "next/image";
import Link from "next/link";

const essentials = [
  ["Books", "Academic books for coursework and study."],
  ["Pens", "Writing essentials for class and revision."],
  ["Stationery", "Stationery and other student essentials."],
];

export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">M/s. QUADLEARN <span>·</span> Dhaka, Bangladesh</p>
              <h1>
                Past papers <em>in your pocket.</em>
                <br />
                Study essentials <em>at hand.</em>
              </h1>
              <p className="lead">
                QuadLearn supports students of National University Bangladesh in
                two ways: NULearn brings previous-year exam questions and their
                answers together, while our academic e-commerce offers books,
                pens, stationery and other student essentials.
              </p>
              <div className="hero-actions">
                <Link className="button" href="/nulearner">
                  Discover NULearn <span aria-hidden="true">↗</span>
                </Link>
                <Link className="button button-outline" href="/contact-us">
                  Get in touch
                </Link>
              </div>
              <dl className="hero-facts">
                <div>
                  <dt>Digital</dt>
                  <dd>Previous-year questions &amp; answers</dd>
                </div>
                <div>
                  <dt>Physical</dt>
                  <dd>Academic books &amp; essentials</dd>
                </div>
                <div>
                  <dt>For</dt>
                  <dd>National University students</dd>
                </div>
              </dl>
            </div>
            <div className="hero-visual" aria-label="NULearn mobile study illustration">
              <div className="hero-blob" />
              <div className="phone">
                <div className="phone-screen">
                  <div className="phone-status"><span>9:41</span><span>● ● ●</span></div>
                  <div className="phone-top">
                    <span className="phone-name">NULearn</span>
                    <span className="phone-mark" aria-hidden="true">Q</span>
                  </div>
                  <div className="phone-search"><span aria-hidden="true">⌕</span> Find a question</div>
                  <div className="phone-content">
                    <p className="phone-label">Previous-year question</p>
                    <div className="phone-card">
                      <p className="phone-subtitle">National University Bangladesh</p>
                      <h2>Exam questions</h2>
                      <p>Browse previous-year questions in one repository.</p>
                      <div className="phone-answer">
                        <strong>Answers included</strong>
                        <span>Questions and their corresponding answers, together.</span>
                      </div>
                    </div>
                    <div className="phone-card secondary">
                      <p className="phone-label">Study at your pace</p>
                      <p>Learning materials in a mobile collection.</p>
                    </div>
                  </div>
                  <div className="phone-home" />
                </div>
              </div>
              <p className="visual-caption">NULearn · Carry knowledge in your pocket</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">One student-focused mission</p>
            <h2>Academic support, <em>in two forms.</em></h2>
            <p className="intro">
              QuadLearn brings together a digital collection of exam materials
              and the physical supplies students use in their academic lives.
            </p>
          </div>
          <div className="solution-grid">
            <Link href="/nulearner" className="solution-card">
              <span className="card-index">01 / DIGITAL</span>
              <h3>NULearn</h3>
              <p>
                A mobile collection of National University Bangladesh
                previous-year exam questions and corresponding answers.
              </p>
              <span className="card-link">Explore NULearn <span aria-hidden="true">→</span></span>
            </Link>
            <Link href="/contact-us" className="solution-card">
              <span className="card-index">02 / PHYSICAL</span>
              <h3>Academic e-commerce</h3>
              <p>
                Academic books, pens, stationery and other essentials for
                students.
              </p>
              <span className="card-link">Ask about essentials <span aria-hidden="true">→</span></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading section-heading-row">
            <div>
              <p className="eyebrow">Study essentials</p>
              <h2>For the work <em>of learning.</em></h2>
            </div>
            <p className="intro">
              QuadLearn’s academic e-commerce channel offers everyday supplies
              alongside its digital learning materials.
            </p>
          </div>
          <div className="essentials-grid">
            {essentials.map(([name, description], index) => (
              <article className="essential-card" key={name}>
                <span className="essential-number">0{index + 1}</span>
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className="section-end-link">
            <Link className="text-link" href="/contact-us">
              Ask about study essentials <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="home-about">
        <div className="container home-about-inner">
          <div>
            <p className="eyebrow">About QuadLearn</p>
            <h2>Student support with <em>purpose.</em></h2>
            <p>
              Our mission is to make exam-focused learning materials easier to
              access, while connecting students with essential academic
              supplies.
            </p>
            <Link className="button button-light" href="/about-us">
              About our mission <span aria-hidden="true">→</span>
            </Link>
          </div>
          {/* <Image
            src="/logo_quare.png"
            alt="QuadLearn brand mark"
            width={988}
            height={857}
            className="home-brand-mark"
          /> */}
        </div>
      </section>
    </main>
  );
}
