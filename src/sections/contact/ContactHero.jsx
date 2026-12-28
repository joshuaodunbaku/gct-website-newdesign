import contactImg from "@/assets/inSession/KGV_3228.jpg";
import Reveal from "@/components/ui/Reveal";

export default function ContactHero() {
  return (
    <section className="page-hero">
      <div className="page-hero__grid" aria-hidden />
      <div className="wrap page-hero__inner">
        <Reveal>
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <p
                className="d-flex align-items-center gap-2 mb-4 fw-bold text-uppercase"
                style={{
                  fontSize: "0.75rem",
                  letterSpacing: "0.2em",
                  color: "var(--gold-deep)",
                }}
              >
                <span
                  className="rounded-circle"
                  style={{
                    height: "0.5rem",
                    width: "0.5rem",
                    background: "var(--accent)",
                    display: "inline-block",
                  }}
                  aria-hidden
                />
                Get in touch
              </p>
              <h1 className="page-hero__title">
                Let&apos;s start a
                <br />
                <span className="hl">conversation.</span>
              </h1>
              <p className="page-hero__sub">
                Have a question, an idea, or something you would like to
                discuss? Send us a message. We would love to hear from you.
              </p>
            </div>

            <div className="col-lg-6">
              <Reveal delay={0.15}>
                <div className="hero-media">
                  <div className="hero-media__glow" aria-hidden />
                  <div className="hero-media__frame">
                    <div className="hero-media__imgwrap">
                      <img
                        src={contactImg}
                        alt="The GCTechies team"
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
