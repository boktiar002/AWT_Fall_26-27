"use client";

import { useState } from "react";
import { events, categories } from "../data";
import EventCard from "../components/EventCard";

// Events (Client Component)
export default function EventsPage() {
  const [selected, setSelected] = useState("All");

  const filtered = selected === "All" ? events : events.filter((e) => e.category === selected);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">All Events</h1>
        <p className="mt-1 text-slate-600">Pick a category to filter the events.</p>
      </div>

      {/* Filter buttons */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={
              selected === cat
                ? "rounded-full border border-blue-600 bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
                : "rounded-full border border-blue-600 bg-white px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50"
            }
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="text-sm text-slate-500">
        Showing {filtered.length} of {events.length} events
      </p>

      {/* Events grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((e) => (
          <EventCard key={e.id} event={e} />
        ))}
      </div>
    </div>
  );
}
