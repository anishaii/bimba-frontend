import { EmptyChart } from "./ChartCard";

// New tester accounts per day as vertical bars. The count is written above each bar and the date under it.
export default function SignupChart({ days, color = "#6F8FE8" }: { days: { date: string; count: number }[]; color?: string }) {
  const total = days.reduce((sum, day) => sum + day.count, 0);
  if (total === 0) return <EmptyChart>No sign-ups in the last {days.length} days.</EmptyChart>;
  const top = Math.max(...days.map((day) => day.count), 1);
  const label = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

  return (
    <div className="overflow-x-auto">
      <ul className="flex h-44 min-w-[26rem] items-end gap-1.5">
        {days.map((day) => (
          <li key={day.date} className="flex h-full min-w-0 flex-1 flex-col justify-end text-center">
            <span className="text-xs tabular-nums text-muted-foreground">{day.count > 0 ? day.count : ""}</span>
            <span className="mt-1 block rounded-t" style={{ height: `${day.count > 0 ? Math.max(4, (day.count / top) * 100) : 1}%`, backgroundColor: color }} aria-hidden />
            <span className="mt-1 block truncate text-[10px] text-muted-foreground">{label(day.date)}</span>
            <span className="sr-only">
              {label(day.date)}: {day.count} sign-ups
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
