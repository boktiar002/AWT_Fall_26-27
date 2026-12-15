type SeatsBarProps = {
  booked: number;
  seats: number;
};

export default function SeatsBar({ booked, seats }: SeatsBarProps) {
  const isFull = booked >= seats;
  const percent = Math.min(100, Math.round((booked / seats) * 100));

  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-slate-500">
        <span>
          {booked} / {seats} booked
        </span>
        <span className={isFull ? "font-semibold text-red-600" : "text-slate-500"}>
          {isFull ? "Full" : `${seats - booked} left`}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className={isFull ? "h-2 rounded-full bg-red-500" : "h-2 rounded-full bg-blue-500"}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
