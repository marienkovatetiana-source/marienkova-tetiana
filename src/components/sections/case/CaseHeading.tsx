import { Badge } from "@/components/Badge";
import { Reveal } from "../Reveal";

/** The badge with the number of a block and its heading. */
export function CaseHeading({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <Reveal className="flex flex-col gap-4">
      <Badge>{label}</Badge>
      <h2 className="font-display text-section text-ink md:text-display">
        {title}
      </h2>
    </Reveal>
  );
}
