import { Course, MAX_CREDITS } from "../data";

type RegisteredListProps = {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

export default function RegisteredList({ registered, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <aside className="card registered">
      <h2>Registered Courses</h2>

      {registered.length === 0 ? (
        <p className="muted">No courses registered yet.</p>
      ) : (
        <ul>
          {registered.map((c) => (
            <li key={c.code}>
              <span>
                <strong>{c.code}</strong> {c.name} ({c.credits} cr)
              </span>
              <button className="btn btn-danger" onClick={() => onDrop(c.code)}>
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="total">
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>
    </aside>
  );
}
