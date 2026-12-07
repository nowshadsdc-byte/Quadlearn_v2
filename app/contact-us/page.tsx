import type { Metadata } from "next";
import ContactForm from "../../components/contact-form";
import PageIntro from "../../components/page-intro";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact QuadLearn by phone, email, Facebook or at its registered Uttar Khan, Dhaka office.",
};

export default function ContactUsPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="Contact and location" title="Get in touch.">
        <p>
          Questions about NULearn, academic essentials or QuadLearn? Reach us
          using the contact details below.
        </p>
      </PageIntro>
      <section className="section">
        <div className="container contact-grid">
          <aside className="contact-panel">
            <p className="eyebrow">Talk to QuadLearn</p>
            <h2>We’re here to connect.</h2>
            <ul className="contact-list">
              <li>
                <span className="contact-icon" aria-hidden="true">☎</span>
                <div>
                  <h3>Phone</h3>
                  <a href="tel:+8801911115861">+880 1911-115861</a>
                </div>
              </li>
              <li>
                <span className="contact-icon" aria-hidden="true">@</span>
                <div>
                  <h3>Email</h3>
                  <a href="mailto:quadlearn.academia@gmail.com">
                    quadlearn.academia@gmail.com
                  </a>
                </div>
              </li>
              <li>
                <span className="contact-icon" aria-hidden="true">f</span>
                <div>
                  <h3>Facebook</h3>
                  <a href="https://www.facebook.com/nulearn" target="_blank" rel="noreferrer">
                    facebook.com/nulearn <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </li>
              <li>
                <span className="contact-icon" aria-hidden="true">⌖</span>
                <div>
                  <h3>Registered office</h3>
                  <p>
                    Holding-20/189, Balur Math Chowrasta, Uttar Khan,
                    Dhaka-1230, Bangladesh
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Holding-20%2F189%2C+Balur+Math+Chowrasta%2C+Uttar+Khan%2C+Dhaka-1230%2C+Bangladesh"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open in Google Maps <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </li>
              <li>
                <span className="contact-icon" aria-hidden="true">↗</span>
                <div>
                  <h3>Website</h3>
                  <a href="https://www.quadlearn.com" target="_blank" rel="noreferrer">
                    www.quadlearn.com
                  </a>
                </div>
              </li>
            </ul>
          </aside>
          <div className="form-card">
            <p className="eyebrow">Send a message</p>
            <h2>Write to us.</h2>
            <p className="form-intro">
              Fill in the form and your email app will prepare a message to
              QuadLearn.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
