// One headline number with a short label and an optional small note under it.
export default function StatTile({ label, value, note, color }: { label: string; value: string | number; note?: string; color: string }) {
  return (
    <div className="rounded-xl border border-border border-t-4 bg-card/60 p-4" style={{ borderTopColor: color }}>
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
      <p className="mt-2 font-heading text-3xl" style={{ color }}>
        {value}
      </p>
      {note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}
    </div>
  );
}
