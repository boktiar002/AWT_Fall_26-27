import Link from "next/link";
import { initialCourses, MAX_SEATS, seatStatus, toSlug } from "../data";

// 2. Offered courses (Server Component)
export default function CoursesPage() {
  return (
    <section>
      <h1>Offered Courses</h1>
      <table className="table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {initialCourses.map((c) => (
            <tr key={c.code}>
              <td>
                <Link href={`/registration/courses/${toSlug(c.code)}`}>{c.code}</Link>
              </td>
              <td>{c.name}</td>
              <td>{c.credits}</td>
              <td>{c.prereq.length > 0 ? c.prereq.join(", ") : "None"}</td>
              <td>
                {c.enrolled} / {MAX_SEATS}
              </td>
              <td>
                <span className={c.enrolled >= MAX_SEATS ? "badge badge-full" : "badge badge-open"}>
                  {seatStatus(c.enrolled)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
