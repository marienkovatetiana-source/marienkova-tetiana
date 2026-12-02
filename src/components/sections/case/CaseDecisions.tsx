import { Badge } from "@/components/Badge";
import { Reveal } from "../Reveal";
import { CaseCells } from "./CaseCells";

const decisions = [
  {
    label: "Decision 1",
    title: "Treatwell, not our own booking",
    description:
      "A booking system inside the site would run next to Treatwell, and every booking would have to be copied between the two. So the Treatwell widget opens from every Book now button: one calendar, and no new-client commission on bookings that start on the studio's site.",
  },
  {
    label: "Decision 2",
    title: "A course application in 4 steps",
    description:
      "Courses cannot go through Treatwell, so they get their own application: course, start date, details, sent. The studio confirms within one working day.",
  },
  {
    label: "Decision 3",
    title: "A helper and a person, not guessing",
    description:
      "A gel polish takes about an hour, extensions about two and a half. A wrong choice leaves empty hours in the schedule. So a helper describes each treatment by the client's situation, the FAQ answers the rest, and a photo on WhatsApp lets the studio pick the service.",
  },
];

const checks = [
  {
    label: "Tasks",
    title: "Six tasks",
    description:
      "A walkthrough of the clickable mobile wireframes, before any UI: find a price and book, choose a refill, book without an account, check the cancellation rule, apply for the course, find parking.",
  },
  {
    label: "Found",
    title: "What got in the way",
    description:
      "Booking let you pick a time but not a date. It needed a Treatwell account, and the alternative was hidden. Gel polish, BIAB or refill was the hardest choice.",
  },
  {
    label: "Changed",
    title: "What I changed",
    description:
      "A date picker before the time slots. “Prefer not to create an account? Call or WhatsApp us” under the price list. A “Which one do I need?” helper with “Send a photo”. “Where can I park?” in the FAQ.",
  },
];

export function CaseDecisions() {
  return (
    <article id="decisions" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>04 · Decisions</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          What I chose, and why
        </h2>
      </Reveal>
      <CaseCells cells={decisions} />
      <Reveal className="flex flex-col gap-4">
        <h3 className="font-display text-heading text-ink">
          Checked before any UI
        </h3>
      </Reveal>
      <CaseCells cells={checks} />
    </article>
  );
}
