import { VALUES } from "@/data/content";
import Reveal from "@/components/ui/Reveal";

export default function ValuesSection() {
  return (
    <section className="section section--bordered section--white">
      <div className="wrap">
        <Reveal>
          <div className="row">
            <div className="col-lg-8">
              <p className="eyebrow" style={{ color: "var(--gold-deep)" }}>
                WHAT WE BELIEVE
              </p>
              <h2 className="section-title">
                The principles behind GCTechies.
              </h2>
              <p className="section-lead">
                Everything we build is guided by a simple belief: learning
                technology should lead to the ability to actually use it.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="values-grid">
          {VALUES.map((value) => (
            <Reveal key={value.number} className="h-100">
              <article className="value-cell h-100">
                <span className="value-num">{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
