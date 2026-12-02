import { Badge } from "@/components/Badge";
import {
  checkoutImages,
  checkoutMotion,
  nailsImages,
  nailsMotion,
} from "@/data/cases/plantin/scenes";
import { CaseCells } from "./CaseCells";
import { DeviceScene } from "./DeviceScene";
import { Reveal } from "../Reveal";

const results = [
  {
    label: "Delivered",
    title: "What exists",
    description:
      "Research, UX/UI design, a UI Kit with tokens and a coded demo site. A walkthrough of the wireframes led to four changes before any UI.",
  },
  {
    label: "Expected, not measured",
    title: "What it was meant to change",
    description:
      "Fewer wrong bookings, routine calls and no-shows, and less marketplace commission as more clients book from the studio's site. The studio closed, so none of this was measured.",
  },
];

export function CaseSolution() {
  return (
    <article id="solution" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>05 · Solution</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          A site built around booking
        </h2>
        <p className="max-w-prose font-text text-body text-ink md:text-lead">
          Prices before booking, and two equal ways to book: online or with a
          real person on WhatsApp.
        </p>
      </Reveal>
      <Reveal className="rounded-card bg-surface p-8">
        <DeviceScene
          fit="viewport"
          title="Choosing a treatment"
          caption="“Not sure which one?” leads to a helper that describes each treatment by the client's situation. A tap opens the price list with time on every line. Then real work, answers in the FAQ and the salon policy, all before booking."
          desktop={nailsImages.desktop}
          mobile={nailsImages.mobile}
          motion={nailsMotion}
        />
      </Reveal>
      <Reveal className="rounded-card bg-surface p-8">
        <DeviceScene
          fit="viewport"
          title="Buying the online course"
          caption="From the course card to payment: Buy, two fields, one checkbox, Pay. Pay stays disabled until the form is valid. Then a thank-you page with next steps."
          desktop={checkoutImages.desktop}
          mobile={checkoutImages.mobile}
          motion={checkoutMotion}
        />
            </Reveal>
      <CaseCells cells={results} columns={2} />
    </article>
  );
}
