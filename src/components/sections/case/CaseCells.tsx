import { ServiceCell } from "@/components/ServiceCell";
import { Reveal } from "../Reveal";

interface Cell {
  label: string;
  title: string;
  description: string;
}

// Thin lines between cells: one column, then three (or two) from `xl` (the
// text column is narrow before that).
function dividers(index: number, columns: 2 | 3) {
  if (columns === 3) {
    return [
      "border-line",
      index > 0 ? "border-t xl:border-l xl:border-t-0" : "",
    ].join(" ");
  }
  return [
    "border-line",
    index > 0 ? "border-t" : "",
    index === 1 ? "xl:border-t-0" : "",
    index % 2 ? "xl:border-l" : "",
  ].join(" ");
}

/** A row of `ServiceCell`s for the case page (decisions, checks, next steps). */
export function CaseCells({
  cells,
  columns = 3,
}: {
  cells: Cell[];
  columns?: 2 | 3;
}) {
  return (
    <Reveal>
      <ul
        className={`grid overflow-hidden rounded-card border border-line ${
          columns === 3 ? "xl:grid-cols-3" : "xl:grid-cols-2"
        }`}
      >
        {cells.map((cell, index) => (
          <li key={cell.title} className={dividers(index, columns)}>
            <ServiceCell {...cell} />
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
