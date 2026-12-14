// Horizontal-only blur for the card echo layers (CSS blur() cannot blur in one direction).
export function SmearFilters() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute size-0">
      <filter id="smear-x" x="-20%" y="0" width="140%" height="100%">
        <feGaussianBlur stdDeviation="9 0" />
      </filter>
    </svg>
  );
}
