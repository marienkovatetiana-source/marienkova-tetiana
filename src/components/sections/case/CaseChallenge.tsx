import { Badge } from "@/components/Badge";
import { StackCard } from "@/components/StackCard";
import { Reveal } from "../Reveal";

const problems = [
  {
    number: "01",
    title: "Wrong bookings",
    text: "Clients mixed up gel polish, BIAB and a refill. The answer: “Which one do I need?” and a photo on WhatsApp.",
  },
  {
    number: "02",
    title: "Routine calls",
    text: "The admin answered the same questions all day. On the new site every line shows the price and time, with an FAQ below.",
  },
  {
    number: "03",
    title: "Marketplace commission",
    text: "Treatwell charges a salon commission when a new client first books through its marketplace. Bookings from the salon's own site carry none, so every Book now button there opens the Treatwell widget.",
  },
  {
    number: "04",
    title: "No-shows",
    text: "Clients learned the cancellation rule after a missed visit. The new site puts the rule next to the button.",
  },
  {
    number: "05",
    title: "Courses felt too expensive",
    text: "A €400 course had no clear outcome. The new course page shows what you will be able to do and when it pays for itself.",
  },
];

// Each next card sits a little lower in the stack. Top and bottom padding add
// up to the same height, so the steps stay when the stack scrolls away.
const offsets = [
  "md:pb-8",
  "md:pt-2 md:pb-6",
  "md:pt-4 md:pb-4",
  "md:pt-6 md:pb-2",
  "md:pt-8",
];

export function CaseChallenge() {
  return (
    <article id="challenge" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>02 · Challenge</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          Five problems the site had to solve
        </h2>
      </Reveal>
      <ol className="flex flex-col gap-6 md:gap-0">
        {problems.map((problem, index) => (
          <li
            key={problem.number}
            className={`flex flex-col md:sticky md:top-section ${offsets[index]}`}
          >
            {/* The soft shadow lifts the pile off the flat project card. */}
            <div className="flex flex-1 flex-col rounded-card shadow-soft">
              <StackCard
                {...problem}
                tone={index === problems.length - 1 ? "accent" : "surface"}
              />
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}
