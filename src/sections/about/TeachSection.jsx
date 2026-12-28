import { TEACH_ITEMS } from "@/data/content";
import Reveal from "@/components/ui/Reveal";

export default function TeachSection() {
  return (
    <section className="section section--white">
      <div className="wrap">
        <Reveal>
          <div className="text-center">
            <p className="eyebrow" style={{ color: "var(--gold-deep)" }}>
              WHAT WE TEACH
            </p>
            <h2 className="section-title">
              Learn the tools.
              <br />
              Understand the fundamentals.
            </h2>
            <p
              className="section-lead mx-auto"
              style={{ maxWidth: "42rem" }}
            >
              Explore modern web technologies while developing the fundamentals
              that allow you to adapt as technology changes.
            </p>
          </div>
        </Reveal>

        <div className="teach-chips">
          {TEACH_ITEMS.map(({ name, image }) => (
            <Reveal key={name}>
              <span className="pill">
                <img src={image} alt={`${name} logo`} />
                {name}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
