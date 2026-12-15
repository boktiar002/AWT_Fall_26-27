import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS, seatStatus, toSlug } from "../../data";

// 3. Course detail (Server Component)
export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => toSlug(c.code) === code);

  if (!course) {
    notFound();
  }

  const missing = course.prereq.find((p) => !student.completed.includes(p));
  const eligible = missing === undefined;

  return (
    <section>
      <h1>
        {course.code}: {course.name}
      </h1>

      <div className="card">
        <p><strong>Credits:</strong> {course.credits}</p>
        <p>
          <strong>Prerequisite:</strong>{" "}
          {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
        </p>
        <p>
          <strong>Seats:</strong> {course.enrolled} / {MAX_SEATS} ({seatStatus(course.enrolled)})
        </p>
        <p>
          <strong>For {student.name}:</strong>{" "}
          {eligible ? (
            <span className="badge badge-open">Eligible</span>
          ) : (
            <span className="badge badge-full">Not eligible: missing {missing}</span>
          )}
        </p>
      </div>

      <Link href="/registration/courses" className="btn">
        ← Back to courses
      </Link>
    </section>
  );
}
