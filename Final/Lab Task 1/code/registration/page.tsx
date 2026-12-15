import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

// 1. Home (Server Component)
export default function RegistrationHome() {
  return (
    <section>
      <h1>Welcome, {student.name}</h1>

      <div className="card">
        <p><strong>Student ID:</strong> {student.id}</p>
        <p>
          <strong>Completed courses:</strong> {student.completed.join(", ")}
        </p>
      </div>

      <h2>Registration rules</h2>
      <ol className="rules">
        <li><strong>No duplicate:</strong> you cannot take a course you have already registered.</li>
        <li><strong>Prerequisite:</strong> every prerequisite must be in your completed courses.</li>
        <li><strong>Seat limit:</strong> a course can have at most {MAX_SEATS} students.</li>
        <li><strong>Credit limit:</strong> your total registered credits must be {MAX_CREDITS} or less.</li>
      </ol>

      <Link href="/registration/register" className="btn btn-primary">
        Start registration →
      </Link>
    </section>
  );
}
