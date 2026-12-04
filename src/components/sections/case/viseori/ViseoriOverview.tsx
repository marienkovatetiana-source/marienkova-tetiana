import { Badge } from "@/components/Badge";
import { Reveal } from "../../Reveal";

export function ViseoriOverview() {
  return (
    <article id="overview" className="scroll-mt-section">
      <Reveal className="flex flex-col gap-4">
        <Badge>01 · Overview</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          Six services that have to be understood at a glance
        </h2>
        <p className="max-w-prose font-text text-body text-ink md:text-lead">
          VISEORI is a digital agency that builds websites, runs SEO, ads and
          SMM and supports sellers on Amazon. A visitor needs to see quickly
          what it does, find the right service and get in touch. I designed the
          site in Figma and built the front end. Part of the content, including
          case studies and figures, is demo material replaced to comply with
          NDA.
        </p>
      </Reveal>
    </article>
  );
}
