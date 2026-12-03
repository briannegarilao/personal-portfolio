import { sigil, type Curve } from "@/config/sigil";

const WIDTH = 800;
const HEIGHT = 1000;
const CHAR_ASPECT = 0.6;
const STEPS = 600;
const ORDER = { thin: 0, medium: 1, heavy: 2 };
const MIRRORED: Record<string, string> = { "/": "\\", "\\": "/" };

function point([, x0, y0, x1, y1, x2, y2, x3, y3]: Curve, t: number) {
  const u = 1 - t;
  const [a, b, c, d] = [u ** 3, 3 * u * u * t, 3 * u * t * t, t ** 3];
  return {
    x: a * x0 + b * x1 + c * x2 + d * x3,
    y: a * y0 + b * y1 + c * y2 + d * y3,
  };
}

function directionChar(curve: Curve, t: number) {
  const from = point(curve, Math.max(t - 0.01, 0));
  const to = point(curve, Math.min(t + 0.01, 1));
  const dx = ((to.x - from.x) / WIDTH) * sigil.columns * CHAR_ASPECT;
  const dy = ((to.y - from.y) / HEIGHT) * sigil.rows;
  const angle = ((Math.atan2(dy, dx) * 180) / Math.PI + 180) % 180;

  if (angle < 22 || angle > 158) return "-";
  if (angle < 68) return "\\";
  if (angle < 112) return "|";
  return "/";
}

// Dense characters near the root, faint ones at the tip.
function strokeChar(curve: Curve, t: number) {
  const weight = curve[0];
  if (t > 0.93) return ".";
  if (weight === "heavy" && t < 0.4) return "#";
  if (weight === "heavy" && t < 0.65) return "%";
  if (weight === "medium" && t < 0.35) return "%";
  if (weight === "thin" && t > 0.8) return ":";
  return directionChar(curve, t);
}

export function buildSigil(): string[] {
  const { columns, rows, curves, core, stars } = sigil;
  const middle = (columns - 1) / 2;
  const grid = Array.from({ length: rows }, () =>
    Array<string>(columns).fill(" "),
  );

  const plot = (column: number, row: number, char: string) => {
    if (column >= 0 && column <= middle && row >= 0 && row < rows) {
      grid[row][column] = char;
    }
  };

  for (const [column, row] of stars) {
    plot(column, row, "+");
    plot(column, row - 1, "|");
    plot(column, row + 1, "|");
    plot(column - 1, row, "-");
    plot(column + 1, row, "-");
  }

  const thinFirst = [...curves].sort((a, b) => ORDER[a[0]] - ORDER[b[0]]);

  for (const curve of thinFirst) {
    for (let step = 0; step <= STEPS; step++) {
      const t = step / STEPS;
      const { x, y } = point(curve, t);
      const column = Math.round((x / WIDTH) * (columns - 1));
      const toRow = (value: number) =>
        Math.round((value / HEIGHT) * (rows - 1));

      if (curve[0] === "heavy" && t < 0.4) plot(column, toRow(y + 14), "%");
      plot(column, toRow(y), strokeChar(curve, t));
    }
  }

  grid.forEach((line, row) => {
    line[middle] = row < 3 || row > rows - 4 ? ":" : "|";
    if (row > 14 && row < 52 && line[middle - 1] === " ")
      line[middle - 1] = ":";

    for (let column = 0; column < middle; column++) {
      line[columns - 1 - column] = MIRRORED[line[column]] ?? line[column];
    }
  });

  core.halfWidths.forEach((half, index) => {
    grid[core.row + index].fill("@", middle - half, middle + half + 1);
  });

  return grid.map((line) => line.join(""));
}
