import { Link } from "react-router-dom";
import Reveal from "@/components/ui/Reveal";

export default function FinalCtaSection() {
  return (
    <section className="section pt-0">
      <div className="wrap">
        <Reveal>
          <div className="cta-banner">
            <div className="cta-glow cta-glow--tr" aria-hidden />
            <div className="cta-glow cta-glow--bl" aria-hidden />

            <div className="position-relative mx-auto" style={{ maxWidth: "42rem" }}>
              <p className="cta-banner__eyebrow">START BUILDING</p>
              <h2 className="cta-banner__title">
                Your next project starts here.
              </h2>
              <p className="cta-banner__sub">
                Stop just watching tutorials. Learn the skills, build the
                projects and start creating.
              </p>
              <Link to="/courses" className="btn btn-accent cta-banner__action">
                Start learning <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
