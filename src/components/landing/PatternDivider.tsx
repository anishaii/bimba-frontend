// Thin line with a row of small diamonds in the middle: the only Nepali-inspired pattern on the page.
export default function PatternDivider() {
  return (
    <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 sm:px-6" role="separator" aria-hidden="true">
      <span className="h-px flex-1 bg-border" />
      <svg width="132" height="10" viewBox="0 0 132 10" className="text-gold/70" fill="none" stroke="currentColor">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M${i * 11 + 5.5} 1 L${i * 11 + 10} 5 L${i * 11 + 5.5} 9 L${i * 11 + 1} 5 Z`} strokeWidth="0.8" />
        ))}
      </svg>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}
