import { Link } from "react-router-dom";
import Reveal from "@/components/ui/Reveal";

function CourseIcon({ icon, name }) {
  if (typeof icon === "string" && icon.startsWith("bi-")) {
    return <i className={`bi ${icon}`} aria-hidden="true" />;
  }
  return <img src={icon} alt={`${name} logo`} />;
}

export default function CourseCard({ course }) {
  const to = `/programmes/${course.slug}`;

  return (
    <Reveal className="h-100">
      <Link to={to} className="card-course-link h-100">
        <article className="card-course h-100">
          <div className="card-course__top">
            <div className="course-icon">
              <CourseIcon icon={course.icon} name={course.name} />
            </div>
            <span className="level-pill">{course.level}</span>
          </div>

          <div className="d-flex flex-wrap gap-1 mb-2">
            {course.categories.slice(0, 2).map((cat) => (
              <span key={cat} className="pill pill--sm">
                {cat}
              </span>
            ))}
            {course.isNew && <span className="pill pill--sm pill--new">New</span>}
          </div>

          <h3 className="course-title">{course.name}</h3>
          <p className="course-desc">{course.shortDescription}</p>

          <div className="course-foot">
            <span className="course-lessons">View programme</span>
            <span className="course-link">
              Learn more <span className="arrow-icon">→</span>
            </span>
          </div>
        </article>
      </Link>
    </Reveal>
  );
}
