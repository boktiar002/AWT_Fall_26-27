import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

// Home (Server Component)
export default function TechFestHome() {
  const totalSeats = events.reduce((sum, e) => sum + e.seats, 0);
  const totalBooked = events.reduce((sum, e) => sum + e.booked, 0);

  const stats = [
    { label: "Events", value: events.length },
    { label: "Total Seats", value: totalSeats },
    { label: "Seats Left", value: totalSeats - totalBooked },
  ];

  return (
    <div className="space-y-10">
      {/* Hero banner */}
      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-8 text-white shadow-lg md:p-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-100">
          January 10 – 13 · AIUB Campus
        </p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight md:text-5xl">
          AIUB Tech Fest 2026
        </h1>
        <p className="mt-4 max-w-2xl text-base text-sky-50 md:text-lg">
          Four days of hackathons, workshops and showcases. Code, build, learn and compete with
          the best minds on campus.
        </p>
        <Link
          href="/techfest/register"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 shadow transition-colors hover:bg-sky-50"
        >
          Register now →
        </Link>
      </section>

      {/* Stats row */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow"
          >
            <p className="text-3xl font-extrabold text-indigo-700">{s.value}</p>
            <p className="mt-1 text-sm font-medium text-slate-500">{s.label}</p>
          </div>
        ))}
      </section>

      {/* Featured events */}
      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-2xl font-bold">Featured Events</h2>
          <Link href="/techfest/events" className="text-sm font-semibold text-blue-600 hover:text-blue-800">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      </section>
    </div>
  );
}
