import { Badge } from "@/components/Badge";
import { Reveal } from "../Reveal";

export function CaseOverview() {
  return (
    <article id="overview" className="scroll-mt-section">
      <Reveal className="flex flex-col gap-4">
        <Badge>01 · Overview</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          A studio with no website of its own
        </h2>
        <p className="max-w-prose font-text text-body text-ink md:text-lead">
          Nails, lashes and brows, face care, permanent make-up and an academy
          on Plantinkaai. Clients booked through a marketplace or called the
          admin. I designed and built a site where they pick a treatment, see
          the price and book in a few taps. The studio has since closed, so the
          site stays a demo.
        </p>
      </Reveal>
    </article>
  );
}
