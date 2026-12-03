const strokes = [
  "M100 10 L100 390",
  "M100 70 C100 130 60 140 15 120 C55 150 70 175 62 215",
  "M100 150 C90 195 55 215 30 270 C70 245 90 250 100 270",
  "M100 250 C95 300 70 315 45 320 C75 330 92 345 100 375",
  "M62 215 L40 205 M30 270 L33 298 M15 120 L8 92",
];

export function Sigil({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 400"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className={className}
    >
      {[undefined, "matrix(-1 0 0 1 200 0)"].map((mirror) => (
        <g key={mirror ?? "left"} transform={mirror}>
          {strokes.map((path) => (
            <path key={path} d={path} />
          ))}
        </g>
      ))}
      <path
        d="M100 188 L108 200 L100 212 L92 200 Z"
        className="fill-accent stroke-accent"
      />
    </svg>
  );
}
