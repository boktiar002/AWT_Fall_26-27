import { Course, MAX_SEATS, seatStatus } from "../data";

type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

export default function CourseRow({ course, onTake }: CourseRowProps) {
  const isFull = course.enrolled >= MAX_SEATS;

  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</td>
      <td>
        {course.enrolled} / {MAX_SEATS}
      </td>
      <td>
        <span className={isFull ? "badge badge-full" : "badge badge-open"}>
          {seatStatus(course.enrolled)}
        </span>
      </td>
      <td>
        <button className="btn btn-primary" onClick={() => onTake(course.code)}>
          Take
        </button>
      </td>
    </tr>
  );
}
