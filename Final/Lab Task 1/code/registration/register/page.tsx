"use client";

import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS, Course } from "../data";
import CourseRow from "../_components/CourseRow";
import RegisteredList from "../_components/RegisteredList";
import MessageBox, { Message } from "../_components/MessageBox";

// 4. Register (Client Component)
export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // Rule 1: No duplicate
    if (registered.some((r) => r.code === course.code)) {
      setMessage({ type: "error", text: `You have already taken ${course.code}.` });
      return;
    }

    // Rule 2: Prerequisite
    const hasPrereq = course.prereq.every((p) => student.completed.includes(p));
    if (!hasPrereq) {
      const missing = course.prereq.find((p) => !student.completed.includes(p));
      setMessage({
        type: "error",
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missing}.`,
      });
      return;
    }

    // Rule 3: Seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ type: "error", text: `${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).` });
      return;
    }

    // Rule 4: Credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        type: "error",
        text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
      });
      return;
    }

    // All rules passed: register (immutable updates)
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setRegistered([...registered, course]);
    setMessage({ type: "success", text: `${course.code} registered successfully.` });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((r) => r.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ type: "success", text: `${code} dropped successfully.` });
  }

  return (
    <section>
      <h1>Course Registration</h1>
      <p className="muted">
        {student.name} ({student.id})
      </p>

      <MessageBox message={message} />

      <div className="register-grid">
        <table className="table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Credits</th>
              <th>Prerequisite</th>
              <th>Seats</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <CourseRow key={c.code} course={c} onTake={handleTake} />
            ))}
          </tbody>
        </table>

        <RegisteredList registered={registered} totalCredits={totalCredits} onDrop={handleDrop} />
      </div>
    </section>
  );
}
