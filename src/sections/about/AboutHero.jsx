import { Link } from "react-router-dom";
import aboutImg from "@/assets/inSession/KGV_3206.jpg";
import Reveal from "@/components/ui/Reveal";

export default function AboutHero() {
  return (
    <section className="page-hero">
      <div className="page-hero__grid" aria-hidden />
      <div className="wrap page-hero__inner">
        <Reveal>
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h1 className="page-hero__title">
                We help people
                <br />
                <span className="hl">learn by building.</span>
              </h1>
              <p className="page-hero__sub">
                GCTechies is a technology education platform focused on helping
                people understand technology, build practical projects and
                develop skills they can use in the real world.
              </p>
              <div className="page-hero__actions">
                <Link to="/courses" className="btn btn-dark">
                  Explore courses
                  <span className="arrow-icon" aria-hidden>
                    →
                  </span>
                </Link>
                <a href="#story" className="btn btn-ghost">
                  Our story
                </a>
              </div>
            </div>

            <div className="col-lg-6">
              <Reveal delay={0.15}>
                <div className="hero-media">
                  <div className="hero-media__glow" aria-hidden />
                  <div className="hero-media__frame">
                    <div className="hero-media__imgwrap">
                      <img
                        src={aboutImg}
                        alt="GCTechies learners in a session"
                        className="hero-media__img"
                      />
                      <div className="hero-media__shade" aria-hidden />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
