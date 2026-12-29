import { Link } from "react-router-dom";
import { cybersecurityProgramme as cs } from "@/data/cybersecurity";
import Reveal from "@/components/ui/Reveal";

const AREAS = [
  "Network protection",
  "Vulnerability assessment",
  "Threat detection",
  "Information security",
];

export default function CybersecurityFeature() {
  return (
    <section className="section section--bordered section--white" id="cybersecurity">
      <div className="wrap">
        <Reveal>
          <div className="cyber-feature">
            <div className="cyber-feature__glow" aria-hidden />
            <div className="row align-items-center g-5 position-relative">
              <div className="col-lg-6">
                <div className="d-flex flex-wrap gap-2 mb-3">
                  <span className="pill pill--new">Hot Course</span>
                </div>
                <p className="eyebrow" style={{ color: "var(--gold-deep)" }}>
                  Featured programme
                </p>
                <h2 className="section-title">{cs.name}</h2>
                <p className="section-lead">{cs.hero.description}</p>
                <div className="cyber-price cyber-price--dark">
                  <span className="cyber-price__label">Programme fee</span>
                  <span className="cyber-price__amount">{cs.fee}</span>
                  <span className="cyber-price__note">{cs.feeNote}</span>
                </div>
                <div className="cyber-feature__areas">
                  {AREAS.map((area) => (
                    <span key={area} className="cyber-feature__area">
                      <span aria-hidden>✓</span> {area}
                    </span>
                  ))}
                </div>
                <div className="d-flex flex-wrap gap-3 mt-4">
                  <Link
                    to="/programmes/cybersecurity"
                    className="btn btn-dark"
                  >
                    View Programme
                    <span className="arrow-icon" aria-hidden>
                      →
                    </span>
                  </Link>
                  <Link
                    to={`/contact?programme=${encodeURIComponent(cs.name)}`}
                    className="btn btn-ghost"
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="inline-photo">
                  <img
                    src={cs.image}
                    alt={cs.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
