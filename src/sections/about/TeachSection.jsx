import { TEACH_ITEMS } from "@/data/content";
import Reveal from "@/components/ui/Reveal";

export default function TeachSection() {
  return (
    <section className="section section--white">
      <div className="wrap">
        <Reveal>
          <div className="text-center">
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

        <Reveal delay={0.1}>
          <div className="teach-chips">
            {TEACH_ITEMS.map(({ name, image }) => (
              <span key={name} className="pill">
                <img src={image} alt={`${name} logo`} />
                {name}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
