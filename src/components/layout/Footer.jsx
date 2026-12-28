import { Suspense, lazy } from "react";
import { Link } from "react-router-dom";

const DotLottieReact = lazy(() =>
  import("@lottiefiles/dotlottie-react").then((m) => ({
    default: m.DotLottieReact,
  })),
);
import logo from "@/assets/images/logo.png";
import NewsletterForm from "@/components/forms/NewsletterForm";
import Reveal from "@/components/ui/Reveal";
import { siteInfo } from "@/data/site";

const COMPANY_LINKS = [
  { to: "/about", label: "About Us" },
  { to: "/programmes", label: "Programmes" },
  { to: "/why-choose-us", label: "Why Choose Us" },
  { to: "/contact", label: "Contact Us" },
];

const LEGAL_LINKS = [
  { to: "/privacy-policy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms & Conditions" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Reveal>
          <section className="footer-cta" aria-label="Start your journey">
            <div className="footer-cta__glow footer-cta__glow--tr" />
            <div className="footer-cta__glow footer-cta__glow--bl" />

            <div className="footer-cta__content">
              <p className="footer-cta__eyebrow">Start your journey</p>
              <h2 className="footer-cta__title">
                Your next project
                <br />
                starts here.
              </h2>
              <p className="footer-cta__sub">
                Learn modern technology, build practical projects and develop
                the confidence to create things on your own.
              </p>
              <Link to="/programmes" className="footer-cta__action">
                <span>Explore programmes</span>
                <span className="footer-cta__arrow" aria-hidden>
                  →
                </span>
              </Link>
            </div>

            <div className="footer-cta__media">
              <div className="footer-cta__media-glow" />
              <div className="footer-cta__lottie">
                <Suspense fallback={null}>
                  <DotLottieReact
                    src="https://lottie.host/36822aa1-b2d5-4255-9b5d-9d8837143eba/gF9irMDAfj.lottie"
                    autoplay
                    loop
                  />
                </Suspense>
              </div>
            </div>
          </section>
        </Reveal>

        <div className="footer-grid">
          {/* Brand */}
          <div>
            <Link to="/" className="footer-brand">
              <img src={logo} alt="GCTechies logo" />
              <span className="footer-brand__name">GCTechies</span>
            </Link>
            <p className="footer-brand__sub">
              {siteInfo.name} — {siteInfo.tagline}. Practical technology
              training designed to help you learn, build and grow.
            </p>
            <div className="footer-tags">
              <span>Learn</span>
              <span>Build</span>
              <span>Grow</span>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="footer-title">Company</h3>
            <nav className="footer-links" aria-label="Company links">
              {COMPANY_LINKS.map(({ to, label }) => (
                <Link key={label} to={to}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="footer-title">Contact</h3>
            <nav className="footer-links" aria-label="Contact information">
              <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
              <a href={`tel:${siteInfo.phone.replace(/\s/g, "")}`}>
                {siteInfo.phone}
              </a>
              <a
                href={siteInfo.whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp us
              </a>
              <span className="footer-links__static">{siteInfo.location}</span>
            </nav>
          </div>

          <NewsletterForm />
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {siteInfo.name}. All rights reserved.
          </p>
          <div className="footer-bottom__links">
            {LEGAL_LINKS.map(({ to, label }) => (
              <Link key={label} to={to}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
