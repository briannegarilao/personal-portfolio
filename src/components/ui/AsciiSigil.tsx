import { buildSigil } from "@/lib/ascii";

const lines = buildSigil();

export function AsciiSigil({ className = "" }: { className?: string }) {
  return (
    <pre
      aria-hidden="true"
      className={`font-mono leading-[1.06] select-none ${className}`}
    >
      {lines.map((line, row) => (
        <span key={row} className="block">
          {line.split(/(@+)/).map((part, index) => (
            <span
              key={index}
              className={part.startsWith("@") ? "text-accent" : undefined}
            >
              {part}
            </span>
          ))}
        </span>
      ))}
    </pre>
  );
}
