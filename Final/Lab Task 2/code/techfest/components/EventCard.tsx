import Link from "next/link";
import { TechEvent } from "../data";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type EventCardProps = {
  event: TechEvent;
};

export default function EventCard({ event }: EventCardProps) {
  const isFull = event.booked >= event.seats;

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow transition-shadow duration-300 hover:shadow-xl">
      <div className="flex items-center justify-between">
        <CategoryBadge category={event.category} />
        <span className="text-sm font-medium text-slate-500">{event.date}</span>
      </div>

      <div>
        <h3 className="text-lg font-bold text-slate-900">{event.title}</h3>
        <p className="mt-1 text-sm text-slate-600">📍 {event.venue}</p>
      </div>

      <SeatsBar booked={event.booked} seats={event.seats} />

      {isFull ? (
        <button
          disabled
          className="mt-auto w-full rounded-lg bg-blue-600 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600"
        >
          Sold out
        </button>
      ) : (
        <Link
          href={`/techfest/register?event=${event.id}`}
          className="mt-auto block w-full rounded-lg bg-blue-600 py-2 text-center font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Book
        </Link>
      )}
    </div>
  );
}
