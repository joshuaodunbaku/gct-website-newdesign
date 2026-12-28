import { JOURNEY } from "@/data/content";
import Reveal from "@/components/ui/Reveal";

export default function JourneySection() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="row g-5">
          <div className="col-lg-5">
            <Reveal>
              <p className="eyebrow" style={{ color: "var(--gold-deep)" }}>
                THE JOURNEY
              </p>
              <h2 className="section-title">
                From curious
                <br />
                to capable.
              </h2>
              <p className="section-lead">
                Learning is a process. Our approach is designed to help you keep
                moving forward without getting lost in the noise.
              </p>
            </Reveal>
          </div>

          <div className="col-lg-7">
            <div className="journey-list">
              {JOURNEY.map((step, i) => (
                <Reveal key={step.number} delay={i * 0.08}>
                  <div className="journey-row">
                    <span className="journey-num">{step.number}</span>
                    <span>
                      <h3 className="h5 mb-1">{step.title}</h3>
                      <p className="mb-0">{step.description}</p>
                    </span>
                    <span className="journey-arrow" aria-hidden>
                      →
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
