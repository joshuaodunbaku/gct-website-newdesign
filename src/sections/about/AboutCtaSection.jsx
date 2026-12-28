import { Link } from "react-router-dom";
import Reveal from "@/components/ui/Reveal";

export default function AboutCtaSection() {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal>
          <div className="cta-banner cta-banner--ink">
            <div className="cta-glow cta-glow--tr" aria-hidden />
            <div className="cta-glow cta-glow--bl" aria-hidden />

            <div
              className="position-relative mx-auto"
              style={{ maxWidth: "48rem" }}
            >
              <p className="cta-banner__eyebrow">START LEARNING</p>
              <h2 className="cta-banner__title">
                Ready to build
                <br />
                something?
              </h2>
              <p className="cta-banner__sub">
                Start your learning journey and turn the things you learn into
                projects you can actually be proud of.
              </p>
              <Link to="/courses" className="btn btn-accent cta-banner__action">
                Explore courses <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
