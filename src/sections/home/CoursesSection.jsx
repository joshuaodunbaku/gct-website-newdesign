import { Link } from "react-router-dom";
import { getFeaturedCourses } from "@/data/courses";
import CourseCard from "@/components/course/CourseCard";
import Reveal from "@/components/ui/Reveal";

const FEATURED = getFeaturedCourses();

export default function CoursesSection() {
  return (
    <section className="section" id="courses">
      <div className="wrap">
        <Reveal>
          <div className="row">
            <div className="col-lg-8">
              <h2 className="section-title">
                Start with the skills.
                <br />
                Build from there.
              </h2>
              <p className="section-lead">
                Practical programmes designed to take you from learning the
                basics to building projects you can actually use.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="cards-grid">
            {FEATURED.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="text-center mt-4">
            <Link to="/programmes" className="btn-outline">
              View all programmes <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
