import { Badge } from "@/components/Badge";
import { Reveal } from "../../Reveal";

export function OkvadaOverview() {
  return (
    <article id="overview" className="scroll-mt-section">
      <Reveal className="flex flex-col gap-4">
        <Badge>01 · Overview</Badge>
        <h2 className="font-display text-heading text-ink md:text-display">
          A carrier with its own fleet, and two kinds of visitors
        </h2>
        <p className="max-w-prose font-text text-body text-ink md:text-lead">
          OKVADA is a Lithuanian road freight company with its own Mercedes-Benz
          fleet of more than 60 trucks. Its site has to earn the trust of
          business clients and also bring in drivers. I designed it in Figma and
          built it in plain HTML, CSS and JavaScript. It is live in English and
          German.
        </p>
      </Reveal>
    </article>
  );
}
