import { useParams, Link, Navigate } from "react-router-dom";
import Seo from "@/seo/Seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CourseGrid from "@/components/course/CourseGrid";
import Reveal from "@/components/ui/Reveal";
import { getCourseBySlug, getRelatedCourses } from "@/data/courses";
import { siteInfo } from "@/data/site";

function CourseIcon({ icon, name }) {
  if (typeof icon === "string" && icon.startsWith("bi-")) {
    return <i className={`bi ${icon}`} aria-hidden="true" />;
  }
  return <img src={icon} alt={`${name} logo`} />;
}

export default function CourseDetailsPage() {
  const { slug } = useParams();
  const course = getCourseBySlug(slug);

  if (!course) return <Navigate to="/programmes" replace />;
  if (course.dedicatedPage) return <Navigate to="/programmes/cybersecurity" replace />;

  const related = getRelatedCourses(course);
  const enquireTo = `/contact?programme=${encodeURIComponent(course.programmeName || course.name)}`;

  return (
    <>
      <Seo
        title={course.name}
        description={course.shortDescription}
        path={`/programmes/${course.slug}`}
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
              <div className="d-flex flex-wrap gap-2 mb-4">
                {course.categories.map((cat) => (
                  <span key={cat} className="chip">
                    {cat}
                  </span>
                ))}
                {course.isNew && <span className="chip chip--new">Hot</span>}
                <span className="chip chip--level">{course.level}</span>
              </div>
              <div className="course-detail-hero">
                <div className="course-detail-hero__icon">
                  <CourseIcon icon={course.icon} name={course.name} />
                </div>
                <div>
                  <h1 className="page-hero__title">{course.name}</h1>
                  <p className="page-hero__sub">{course.shortDescription}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Overview */}
        <section className="section" aria-label={`${course.name} overview`}>
          <div className="wrap">
            <div className="course-detail">
              <Reveal>
                <p className="course-lead">{course.description}</p>
                {course.note && <p className="course-note">{course.note}</p>}
                {course.additionalInfo && (
                  <p className="course-note">{course.additionalInfo}</p>
                )}
                {course.tutor && (
                  <p className="course-tutor">
                    Instructor: <strong>{course.tutor}</strong>
                  </p>
                )}
                <div className="d-flex flex-wrap gap-3 mt-4">
                  <Link to={enquireTo} className="btn btn-dark">
                    Enquire About This Programme
                    <span className="arrow-icon" aria-hidden>
                      →
                    </span>
                  </Link>
                  <a
                    href={siteInfo.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Curriculum */}
        <section className="section section--white" aria-labelledby="topics-heading">
          <div className="wrap">
            <div className="topics-layout">
              <Reveal>
                <p className="eyebrow" style={{ color: "var(--gold-deep)" }}>
                  Curriculum
                </p>
                <h2 id="topics-heading" className="section-title">
                  What you&apos;ll learn
                </h2>
                <p className="section-lead">
                  {course.topics.length > 0
                    ? "Key topics covered in this programme."
                    : "Get the full syllabus and enrolment details."}
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                {course.topics.length > 0 ? (
                  <ol className="topics-list">
                    {course.topics.map((topic, i) => (
                      <li key={topic}>
                        <span className="topics-list__num">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {topic}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <div className="topics-empty">
                    <p>
                      A detailed module-by-module syllabus for {course.name} is
                      available on request.
                    </p>
                    <Link to={enquireTo} className="btn btn-ghost">
                      Request Syllabus
                    </Link>
                  </div>
                )}
              </Reveal>
            </div>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="section" aria-labelledby="related-heading">
            <div className="wrap">
              <Reveal>
                <h2 id="related-heading" className="section-title mb-4">
                  Related programmes
                </h2>
              </Reveal>
              <CourseGrid courses={related} />
            </div>
          </section>
        )}

        {/* CTA */}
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
                  <p className="cta-banner__eyebrow">ENROLMENT</p>
                  <h2 className="cta-banner__title">
                    Interested in {course.name}?
                  </h2>
                  <p className="cta-banner__sub">
                    Send us an enquiry and we&apos;ll share programme details,
                    schedule and enrolment information.
                  </p>
                  <div className="d-flex flex-wrap justify-content-center gap-3">
                    <Link
                      to={enquireTo}
                      className="btn btn-accent cta-banner__action"
                    >
                      Enquire Now <span aria-hidden>→</span>
                    </Link>
                    <Link to="/programmes" className="btn btn-ghost">
                      ← All programmes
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
