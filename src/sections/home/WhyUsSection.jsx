import { BENEFITS } from "@/data/content";
import Reveal from "@/components/ui/Reveal";

export default function WhyUsSection() {
  return (
    <section className="section" id="why-us">
      <div className="wrap">
        <Reveal>
          <div className="mx-auto text-center" style={{ maxWidth: "42rem" }}>
            <h2 className="section-title">More than tutorials.</h2>
            <p className="section-lead mx-auto">
              Develop the skills and experience needed to move from watching
              code to actually building with it.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="cards-grid">
            {BENEFITS.map((benefit) => (
              <article key={benefit.number} className="card-benefit h-100">
                <span className="benefit-num">{benefit.number}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
