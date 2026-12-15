// Three small waves. With `still` they are drawn flat, which is how the button looks once motion is reduced.
export function MotionIcon({ still = false, className = "" }: { still?: boolean; className?: string }) {
  const lines = still ? [4, 8, 12] : [3, 8, 13];
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {lines.map((y) => (
        <path key={y} d={still ? `M1.5 ${y}H14.5` : `M1.5 ${y}c2-3 3-3 5 0s3 3 5 0 2-2 2.5-1.5`} />
      ))}
    </svg>
  );
}
