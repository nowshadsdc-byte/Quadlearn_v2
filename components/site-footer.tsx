import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/nulearner", label: "NULearner" },
  { href: "/about-us", label: "About us" },
  { href: "/company-info", label: "Company info" },
  { href: "/contact-us", label: "Contact us" },
];

const customerLinks = [
  { href: "/faq", label: "FAQ" },
  { href: "/customer-reviews", label: "Customer Reviews / Testimonials" },
  { href: "/shipping-information", label: "Shipping Information" },
  { href: "/return-refund-policy", label: "Return & Refund Policy" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-conditions", label: "Terms & Conditions" },
  { href: "/payment-methods", label: "Payment Methods" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" aria-label="QuadLearn home">
              <Image
                src="/logo_quare.png"
                alt="QuadLearn"
                width={988}
                height={857}
                className="footer-logo"
              />
            </Link>
            <p>
              M/s. QUADLEARN is a Bangladesh-based EdTech and academic
              e-commerce partnership firm supporting National University
              Bangladesh students.
            </p>
          </div>
          <div>
            <h2>Explore</h2>
            <ul className="footer-links">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Customer care</h2>
            <ul className="footer-links">
              {customerLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Connect</h2>
            <ul className="footer-links">
              <li>
                <a href="tel:+8801911115861">+880 1911-115861</a>
              </li>
              <li>
                <a href="mailto:quadlearn.academia@gmail.com">
                  quadlearn.academia@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/nulearn"
                  target="_blank"
                  rel="noreferrer"
                >
                  facebook.com/nulearn <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a href="https://www.quadlearn.com" target="_blank" rel="noreferrer">
                  www.quadlearn.com <span aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2>Registered particulars</h2>
            <ul className="footer-legal">
              <li>M/s. QUADLEARN</li>
              <li>Partnership firm under the Partnership Act, 1932</li>
              <li>RJSC registration: KHP-574/2025</li>
              <li>DNCC trade licence: TRAD/DNCC/018693/2025</li>
              <li>TIN: 716206983698</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 M/s. QUADLEARN. All rights reserved.</span>
          <span>Uttar Khan, Dhaka, Bangladesh</span>
        </div>
      </div>
    </footer>
  );
}
