import pic2 from "@/assets/inSession/KGV_3298.jpeg";
import reactLogo from "@/assets/images/react-original.svg";
import jsLogo from "@/assets/images/javascript-original.svg";
import Reveal from "@/components/ui/Reveal";

export default function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero__grid" aria-hidden />

      <div className="wrap hero__inner">
        <div className="row align-items-center g-5">
          {/* Copy */}
          <div className="col-lg-6">
            <Reveal>
              <h1 className="hero__title">
                Stop watching.
                <br />
                <span className="hl">Start building.</span>
              </h1>

              <p className="hero__sub">
                Learn coding through structured training and practical
                projects. Build the skills you need to create websites,
                applications and software.
              </p>

              <div className="hero__actions">
                <a href="#courses" className="btn btn-dark">
                  Explore courses
                  <span className="arrow-icon" aria-hidden>
                    →
                  </span>
                </a>
                <a href="#learning" className="btn btn-ghost">
                  See how you&apos;ll learn
                </a>
              </div>

              <div className="hero__points">
                <span>✓ Project-based</span>
                <span>✓ Structured</span>
                <span>✓ Beginner-friendly</span>
              </div>
            </Reveal>
          </div>

          {/* Visual */}
          <div className="col-lg-6">
            <Reveal delay={0.15}>
              <div className="hero-media">
                <div className="hero-media__glow" aria-hidden />

                <div className="hero-media__frame">
                  <div className="hero-media__imgwrap">
                    <img
                      src={pic2}
                      alt="Students learning technology"
                      className="hero-media__img"
                      fetchPriority="high"
                    />
                    <div className="hero-media__shade" aria-hidden />
                  </div>
                </div>

                <div className="float-card float-card--tl">
                  <span className="float-card__icon float-card__icon--blue">
                    <img src={reactLogo} alt="React" />
                  </span>
                  <span>
                    <span className="float-card__label">Build with </span>
                    <span className="float-card__value">React</span>
                  </span>
                </div>

                <div className="float-card float-card--br">
                  <span className="float-card__icon float-card__icon--yellow">
                    <img src={jsLogo} alt="JavaScript" />
                  </span>
                  <span>
                    <span className="float-card__label">Learn </span>
                    <span className="float-card__value">JavaScript</span>
                  </span>
                </div>

                <div className="hero-badge">
                  <p className="hero-badge__eyebrow">GCT approach</p>
                  <p className="hero-badge__text">Learn by building</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
