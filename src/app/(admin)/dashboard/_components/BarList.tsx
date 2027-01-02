import { EmptyChart } from "./ChartCard";

export interface BarItem {
  label: string;
  value: number;
  // small text after the number, for example "42%" or "2019"
  note?: string;
  // bar colour; when missing the list's own colour is used
  color?: string;
}

// Horizontal bars drawn with plain divs (no chart library). Each bar shows its real number, and bars share one scale.
export default function BarList({ items, max, empty, unit, color = "#4BA77B" }: { items: BarItem[]; max?: number; empty: string; unit?: string; color?: string }) {
  if (items.length === 0) return <EmptyChart>{empty}</EmptyChart>;
  const top = max ?? Math.max(...items.map((item) => item.value), 1);

  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.label} className="grid grid-cols-[minmax(0,9rem)_1fr_auto] items-center gap-3 text-sm sm:grid-cols-[minmax(0,12rem)_1fr_auto]">
          <span className="truncate" title={item.label}>
            {item.label}
            {item.note && <span className="ml-1 text-xs text-muted-foreground">{item.note}</span>}
          </span>
          <span className="h-3 overflow-hidden rounded-full bg-secondary" aria-hidden>
            <span className="block h-full rounded-full" style={{ width: `${Math.max(2, (item.value / top) * 100)}%`, backgroundColor: item.color ?? color }} />
          </span>
          <span className="w-12 text-right tabular-nums text-muted-foreground">
            {item.value}
            {unit}
          </span>
        </li>
      ))}
    </ul>
  );
}
