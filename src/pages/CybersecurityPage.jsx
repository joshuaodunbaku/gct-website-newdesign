import { Link } from "react-router-dom";
import Seo from "@/seo/Seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Accordion from "@/components/ui/Accordion";
import Reveal from "@/components/ui/Reveal";
import { cybersecurityProgramme as cs } from "@/data/cybersecurity";

const enquireTo = `/contact?programme=${encodeURIComponent(cs.name)}`;

const infoByLabel = Object.fromEntries(
  cs.programmeInfo.map((info) => [info.label, info]),
);

export default function CybersecurityPage() {
  return (
    <>
      <Seo
        title="Cybersecurity Professional Training"
        description="Structured cybersecurity training covering network protection, vulnerability assessment, threat detection and information security at GCTechies."
        path="/programmes/cybersecurity"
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
                <div className="col-lg-7">
                  <div className="d-flex flex-wrap gap-2 mb-4">
                    <span className="chip chip--new">Hot Course</span>
                  </div>
                  <h1 className="page-hero__title">{cs.hero.headline}</h1>
                  <p className="page-hero__sub">{cs.hero.description}</p>
                  <div className="cyber-price">
                    <span className="cyber-price__label">Programme fee</span>
                    <span className="cyber-price__amount">{cs.fee}</span>
                    <span className="cyber-price__note">{cs.feeNote}</span>
                  </div>
                  <div className="page-hero__actions">
                    <Link to={enquireTo} className="btn btn-dark">
                      Enquire About Enrolment
                      <span className="arrow-icon" aria-hidden>
                        →
                      </span>
                    </Link>
                    <a href="#curriculum" className="btn btn-ghost">
                      View Curriculum
                    </a>
                  </div>
                </div>
                <div className="col-lg-5">
                  <Reveal delay={0.15}>
                    <div className="hero-media">
                      <div className="hero-media__glow" aria-hidden />
                      <div className="hero-media__frame">
                        <div className="hero-media__imgwrap">
                          <img
                            src={cs.image}
                            alt={cs.imageAlt}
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

        {/* Overview */}
        <section className="section" aria-labelledby="cyber-overview">
          <div className="wrap">
            <div className="topics-layout">
              <Reveal>
                <p className="eyebrow" style={{ color: "var(--gold-deep)" }}>
                  {cs.overview.eyebrow}
                </p>
                <h2 id="cyber-overview" className="section-title">
                  {cs.overview.title}
                </h2>
                <div className="cyber-prose">
                  {cs.overview.paragraphs.map((p) => (
                    <p key={p.slice(0, 30)}>{p}</p>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="value-cell h-100">
                  <h3 className="h5 mb-3">At a glance</h3>
                  <dl className="cyber-glance">
                    <div>
                      <dt>Programme</dt>
                      <dd>{cs.name}</dd>
                    </div>
                    <div>
                      <dt>Fee</dt>
                      <dd className="cyber-glance__fee">{cs.fee}</dd>
                    </div>
                    <div>
                      <dt>Format</dt>
                      <dd className={infoByLabel["Training format"]?.unconfirmed ? "is-unconfirmed" : ""}>
                        {infoByLabel["Training format"]?.value}
                      </dd>
                    </div>
                    <div>
                      <dt>Level</dt>
                      <dd>Beginner-friendly</dd>
                    </div>
                  </dl>
                  <Link to={enquireTo} className="btn btn-ghost mt-3">
                    Enquire Now
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Why study */}
        <section
          className="section section--bordered section--white"
          aria-labelledby="why-cyber"
        >
          <div className="wrap">
            <Reveal>
              <div className="mx-auto text-center" style={{ maxWidth: "42rem" }}>
                <p className="eyebrow" style={{ color: "var(--gold-deep)" }}>
                  {cs.whyStudy.eyebrow}
                </p>
                <h2 id="why-cyber" className="section-title">
                  {cs.whyStudy.title}
                </h2>
              </div>
            </Reveal>
            <div className="cards-grid mt-4">
              {cs.whyStudy.points.map((point, i) => (
                <Reveal key={point.title} delay={(i % 3) * 0.07} className="h-100">
                  <article className="card-benefit h-100">
                    <span className="benefit-num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3>{point.title}</h3>
                    <p>{point.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Audience */}
        <section className="section" aria-labelledby="cyber-audience">
          <div className="wrap">
            <div className="topics-layout">
              <Reveal>
                <p className="eyebrow" style={{ color: "var(--gold-deep)" }}>
                  {cs.audience.eyebrow}
                </p>
                <h2 id="cyber-audience" className="section-title">
                  {cs.audience.title}
                </h2>
                <p className="section-lead">
                  This programme is designed for anyone looking to build a
                  foundation in cybersecurity, whether you&apos;re starting
                  fresh or adding security skills to an existing technical
                  background.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <ul className="cyber-audience-list">
                  {cs.audience.items.map((item) => (
                    <li key={item}>
                      <span className="cyber-check" aria-hidden>
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Curriculum */}
        <section
          className="section section--bordered section--white"
          id="curriculum"
          aria-labelledby="cyber-curriculum"
        >
          <div className="wrap">
            <Reveal>
              <div className="mx-auto text-center" style={{ maxWidth: "42rem" }}>
                <p className="eyebrow">Curriculum</p>
                <h2 id="cyber-curriculum" className="section-title">
                  Programme modules
                </h2>
                <p className="section-lead mx-auto">{cs.curriculumNote}</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <ol className="topics-list cyber-curriculum">
                {cs.curriculum.map((module, i) => (
                  <li key={module}>
                    <span className="topics-list__num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {module}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* Outcomes */}
        <section className="section" aria-labelledby="cyber-outcomes">
          <div className="wrap">
            <div className="topics-layout">
              <Reveal>
                <p className="eyebrow" style={{ color: "var(--gold-deep)" }}>
                  Learning Outcomes
                </p>
                <h2 id="cyber-outcomes" className="section-title">
                  What you&apos;ll be able to do
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <ul className="cyber-outcomes">
                  {cs.outcomes.map((o) => (
                    <li key={o}>
                      <span className="cyber-check" aria-hidden>
                        ✓
                      </span>
                      {o}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Programme info */}
        <section
          className="section section--bordered section--white"
          aria-labelledby="cyber-info"
        >
          <div className="wrap">
            <Reveal>
              <div className="mx-auto text-center" style={{ maxWidth: "42rem" }}>
                <p className="eyebrow">Programme Information</p>
                <h2 id="cyber-info" className="section-title">
                  Key details
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <dl className="cyber-info-grid">
                {cs.programmeInfo.map((info) => (
                  <div key={info.label} className="cyber-info-item">
                    <dt>{info.label}</dt>
                    <dd className={info.unconfirmed ? "is-unconfirmed" : ""}>
                      {info.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" aria-labelledby="cyber-faq">
          <div className="wrap">
            <div className="topics-layout">
              <Reveal>
                <p className="eyebrow" style={{ color: "var(--gold-deep)" }}>
                  FAQ
                </p>
                <h2 id="cyber-faq" className="section-title">
                  Frequently asked questions
                </h2>
                <p className="section-lead">
                  Can&apos;t find your answer?{" "}
                  <Link to="/contact" className="link-arrow d-inline-flex">
                    Contact us <span aria-hidden>→</span>
                  </Link>{" "}
                  and we&apos;ll help.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <Accordion items={cs.faqs} />
              </Reveal>
            </div>
          </div>
        </section>

        {/* Enrolment CTA */}
        <section className="section pt-0">
          <div className="wrap">
            <Reveal>
              <div className="cta-banner cta-banner--ink">
                <div className="cta-glow cta-glow--tr" aria-hidden />
                <div className="cta-glow cta-glow--bl" aria-hidden />
                <div
                  className="position-relative mx-auto"
                  style={{ maxWidth: "48rem" }}
                >
                  <p className="cta-banner__eyebrow">ENROLMENT OPEN</p>
                  <h2 className="cta-banner__title">
                    Ready to enrol in {cs.shortName}?
                  </h2>
                  <p className="cta-banner__sub">
                    Programme fee: <strong>{cs.fee}</strong>. Send us an
                    enquiry to discuss enrolment, scheduling and payment
                    options.
                  </p>
                  <div className="d-flex flex-wrap justify-content-center gap-3">
                    <Link to={enquireTo} className="btn btn-accent cta-banner__action">
                      Enquire About Enrolment <span aria-hidden>→</span>
                    </Link>
                    <Link to="/programmes" className="btn btn-ghost">
                      View Other Programmes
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
