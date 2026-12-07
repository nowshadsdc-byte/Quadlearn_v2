import type { Metadata } from "next";
import PageIntro from "../../components/page-intro";

export const metadata: Metadata = {
  title: "Company Info",
  description:
    "Registration, trade licence, tax and registered address details for M/s. QUADLEARN.",
};

const registrations = [
  {
    label: "Legal business name",
    value: "M/S. QUADLEARN",
    note: "Legal entity name.",
  },
  {
    label: "D-U-N-S Number",
    value: "732333281",
    note: "Data Universal Numbering System business identifier.",
  },
  {
    label: "Partnership registration",
    value: "KHP-574/2025",
    note: "Registered with the Registrar of Joint Stock Companies and Firms (RJSC) on 11 August 2025 under the Partnership Act, 1932.",
  },
  {
    label: "DNCC trade licence",
    value: "TRAD/DNCC/018693/2025",
    note: "IT business licence issued by Dhaka North City Corporation; valid through 30 June 2027.",
  },
  {
    label: "Tax identification number",
    value: "716206983698",
    note: "Taxes Circle-483 (Salary), Taxes Zone 22, Dhaka.",
  },
];

export default function CompanyInfoPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="Company standing" title="Registered, licensed and on the record.">
        <p>
          M/s. QUADLEARN is a Bangladesh-based student-focused EdTech and
          academic e-commerce partnership firm. The details below are drawn
          from the company profile.
        </p>
      </PageIntro>
      <section className="section">
        <div className="container">
          <div className="timeline">
            <article className="timeline-item">
              <p className="timeline-date">12 November 2023</p>
              <h2>Company-stated founding date</h2>
              <p>QuadLearn states that it was founded on this date.</p>
            </article>
            <article className="timeline-item">
              <p className="timeline-date">11 August 2025</p>
              <h2>Formal RJSC registration</h2>
              <p>
                Registered as KHP-574/2025 under the Partnership Act, 1932.
              </p>
            </article>
            <article className="timeline-item">
              <p className="timeline-date">Through 30 June 2027</p>
              <h2>Trade licence validity</h2>
              <p>
                The Dhaka North City Corporation IT business trade licence is
                valid through this date.
              </p>
            </article>
          </div>
          <div className="registration-panel">
            <p className="eyebrow">Licences and registrations</p>
            <h2>Official particulars</h2>
            {registrations.map((record) => (
              <article className="registration-record" key={record.label}>
                <div><span className="record-mark" aria-hidden="true">✓</span></div>
                <div>
                  <h3>{record.label}</h3>
                  <p className="record-value">{record.value}</p>
                  <p>{record.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-pale">
        <div className="container address-row">
          <div>
            <p className="eyebrow">Registered business address</p>
            <h2>Uttar Khan, Dhaka.</h2>
          </div>
          <address>
            Holding-20/189, Balur Math Chowrasta,<br />
            Uttar Khan, Dhaka-1230,<br />
            Bangladesh
          </address>
        </div>
      </section>
    </main>
  );
}
