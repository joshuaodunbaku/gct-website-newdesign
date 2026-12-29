import { Link } from "react-router-dom";
import Seo from "@/seo/Seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import whyImg from "@/assets/inSession/KGV_3346-2.jpg";

const methodology = [
  {
    step: "01",
    title: "Structured curriculum",
    text: "Every programme follows a sequenced syllabus that moves learners from core concepts to applied practice, with no gaps and no guesswork.",
  },
  {
    step: "02",
    title: "Guided, hands-on learning",
    text: "Students learn by doing. Lessons combine explanation with exercises so concepts become practical capability.",
  },
  {
    step: "03",
    title: "Focused technical depth",
    text: "Rather than surface-level exposure, our programmes go deep into the tools and concepts that matter in each discipline.",
  },
  {
    step: "04",
    title: "Direct instructor support",
    text: "Learners study under the guidance of instructors who know the material and are available to answer questions.",
  },
];

const disciplines = [
  { name: "Web Development", desc: "Front-end and back-end technologies for the modern web." },
  { name: "Software Development", desc: "Programming languages and application development." },
  { name: "Database Management", desc: "Relational databases, SQL and data systems." },
  { name: "Cybersecurity", desc: "Protecting systems, networks and information." },
  { name: "Software Engineering", desc: "Architecture, system design and engineering practices." },
  { name: "Web Design", desc: "Layout, styling and interface design fundamentals." },
];

export default function WhyChooseUsPage() {
  return (
    <>
      <Seo
        title="Why Choose Us"
        description="Discover GCTechies' training approach: structured curricula, practical learning and focused technical instruction."
        path="/why-choose-us"
      />
      <Header />
      <main
        className="min-vh-100 overflow-hidden"
        style={{ background: "var(--bg-page)", color: "var(--ink)" }}
      >
        {/* Hero */}
        <section className="page-hero">
          <div className="page-hero__grid" aria-hidden />
          <div className="wrap page-hero__inner">
            <Reveal>
              <div className="row align-items-center g-5">
                <div className="col-lg-6">
                  <h1 className="page-hero__title">
                    How we teach
                    <br />
                    <span className="hl">technology.</span>
                  </h1>
                  <p className="page-hero__sub">
                    Our approach combines structured curricula, practical
                    exercises and direct instructor guidance.
                  </p>
                  <div className="page-hero__actions">
                    <Link to="/programmes" className="btn btn-dark">
                      Explore programmes
                      <span className="arrow-icon" aria-hidden>
                        →
                      </span>
                    </Link>
                  </div>
                </div>
                <div className="col-lg-6">
                  <Reveal delay={0.15}>
                    <div className="hero-media">
                      <div className="hero-media__glow" aria-hidden />
                      <div className="hero-media__frame">
                        <div className="hero-media__imgwrap">
                          <img
                            src={whyImg}
                            alt="GCTechies training session"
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

        {/* Methodology */}
        <section className="section" aria-labelledby="methodology-heading">
          <div className="wrap">
            <Reveal>
              <div className="mx-auto text-center" style={{ maxWidth: "42rem" }}>
                <p className="eyebrow">Methodology</p>
                <h2 id="methodology-heading" className="section-title">
                  A deliberate approach to technical education
                </h2>
                <p className="section-lead mx-auto">
                  Four principles guide how every programme at GCTechies is
                  designed and delivered.
                </p>
              </div>
            </Reveal>
            <div className="cards-grid mt-4">
              {methodology.map((m, i) => (
                <Reveal key={m.step} delay={i * 0.07} className="h-100">
                  <article className="card-benefit h-100">
                    <span className="benefit-num">{m.step}</span>
                    <h3>{m.title}</h3>
                    <p>{m.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Disciplines */}
        <section
          className="section section--bordered section--white"
          aria-labelledby="disciplines-heading"
        >
          <div className="wrap">
            <Reveal>
              <div className="mx-auto text-center" style={{ maxWidth: "42rem" }}>
                <p className="eyebrow" style={{ color: "var(--gold-deep)" }}>
                  Disciplines
                </p>
                <h2 id="disciplines-heading" className="section-title">
                  What we teach
                </h2>
                <p className="section-lead mx-auto">
                  Our programmes span the core areas of ICT and professional
                  technology training.
                </p>
              </div>
            </Reveal>
            <div className="values-grid mt-4">
              {disciplines.map((d, i) => (
                <Reveal key={d.name} delay={(i % 3) * 0.07} className="h-100">
                  <article className="value-cell h-100">
                    <span className="value-num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3>{d.name}</h3>
                    <p>{d.desc}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section pt-0">
          <div className="wrap">
            <Reveal>
              <div className="cta-banner">
                <div className="cta-glow cta-glow--tr" aria-hidden />
                <div className="cta-glow cta-glow--bl" aria-hidden />
                <div
                  className="position-relative mx-auto"
                  style={{ maxWidth: "48rem" }}
                >
                  <p className="cta-banner__eyebrow">FIND YOUR FIT</p>
                  <h2 className="cta-banner__title">
                    Find the programme that fits your goals
                  </h2>
                  <p className="cta-banner__sub">
                    Browse our catalogue or talk to us about which training path
                    suits you.
                  </p>
                  <div className="d-flex flex-wrap justify-content-center gap-3">
                    <Link to="/programmes" className="btn btn-accent cta-banner__action">
                      View Programmes <span aria-hidden>→</span>
                    </Link>
                    <Link to="/contact" className="btn btn-dark">
                      Enquire
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
