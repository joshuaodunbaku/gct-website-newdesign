import { TECH_ITEMS } from "@/data/content";
import Reveal from "@/components/ui/Reveal";

export default function TechStripSection() {
  return (
    <section className="tech-strip">
      <div className="wrap">
        <Reveal>
          <div className="tech-strip__row">
            <div>
              <p className="tech-strip__title">LEARN MODERN TECHNOLOGIES</p>
              <p className="tech-strip__subtitle">
                From your first website to production applications.
              </p>
            </div>

            <div className="tech-strip__chips">
              {TECH_ITEMS.map(({ name, image }) => (
                <span key={name} className="pill">
                  <img src={image} alt={`${name} logo`} />
                  {name}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
