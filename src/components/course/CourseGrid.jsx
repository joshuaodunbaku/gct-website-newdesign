import CourseCard from "@/components/course/CourseCard";

export default function CourseGrid({ courses, emptyMessage }) {
  if (!courses || courses.length === 0) {
    return (
      <div className="course-empty" role="status">
        <p>{emptyMessage || "No programmes match your search."}</p>
      </div>
    );
  }

  return (
    <div className="cards-grid course-grid">
      {courses.map((course) => (
        <CourseCard key={course.slug} course={course} />
      ))}
    </div>
  );
}
