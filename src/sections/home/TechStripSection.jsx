import MarqueeModule from "react-fast-marquee";
import { courses } from "@/data/courses";
import Reveal from "@/components/ui/Reveal";

// react-fast-marquee is CJS; unwrap its default export for Vite interop.
const Marquee = MarqueeModule.default ?? MarqueeModule;

export default function TechStripSection() {
  return (
    <section className="tech-strip text-center">
      <div className="wrap">
        <Reveal>
          <p className="tech-strip__title">LEARN MODERN TECHNOLOGIES</p>
          <p className="tech-strip__subtitle">
            From your first website to production applications. Every programme
            we offer, in motion.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <Marquee
            speed={55}
            pauseOnHover
            gradient
            gradientWidth={80}
            className="tech-marquee"
          >
            {courses.map((course) => (
              <span key={course.slug} className="tech-marquee__item">
                <img src={course.icon} alt="" />
                <span>{course.name}</span>
              </span>
            ))}
          </Marquee>
        </Reveal>
      </div>
    </section>
  );
}
