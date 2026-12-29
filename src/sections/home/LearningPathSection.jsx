import { LEARNING_PATH } from "@/data/content";
import pathImg from "@/assets/inSession/KGV_3238.jpg";
import Reveal from "@/components/ui/Reveal";

export default function LearningPathSection() {
  return (
    <section className="section section--bordered section--white" id="learning">
      <div className="wrap">
        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <Reveal>
              <p className="eyebrow">YOUR LEARNING PATH</p>
              <h2 className="section-title">
                Know exactly what to learn next.
              </h2>
              <p className="section-lead">
                Start with the fundamentals, develop your programming skills
                and gradually move into modern application development.
              </p>
              <a href="#courses" className="link-arrow mt-4 d-inline-flex">
                Explore the learning path <span aria-hidden>→</span>
              </a>

              <div className="inline-photo mt-4">
                <img
                  src={pathImg}
                  alt="Learners working through the GCTechies path"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>

          <div className="col-lg-7">
            <Reveal delay={0.1}>
              <div className="path-wrap">
                <div className="path-card">
                  <div className="path-card__head">
                    <div>
                      <p className="path-card__title">
                        From fundamentals to real apps
                      </p>
                      <p className="path-card__sub">A practical progression</p>
                    </div>
                    <span className="path-card__badge">4 Steps</span>
                  </div>

                  <div className="path-steps">
                    {LEARNING_PATH.map((step, index) => (
                      <div key={step.number} className="path-step">
                        <span className="path-step__icon">
                          <img src={step.image} alt={`${step.title} logo`} />
                        </span>
                        <span>
                          <span className="d-flex align-items-center gap-2">
                            <span className="path-step__num">{step.number}</span>
                            <span className="path-step__title">{step.title}</span>
                          </span>
                          <span className="path-step__desc d-block">
                            {step.description}
                          </span>
                        </span>
                        <span className="path-step__arrow" aria-hidden>
                          →
                        </span>
                        {index < LEARNING_PATH.length - 1 && (
                          <span className="path-step__line" aria-hidden />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
