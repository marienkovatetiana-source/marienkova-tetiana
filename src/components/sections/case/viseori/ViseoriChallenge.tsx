import { Badge } from "@/components/Badge";
import { StackCard } from "@/components/StackCard";
import { Reveal } from "../../Reveal";

const problems = [
  {
    number: "01",
    title: "Many services at once",
    text: "Websites, SEO, Google Ads, Meta Ads, SMM and Amazon. A visitor has to find their own direction without reading about all six.",
  },
  {
    number: "02",
    title: "Cost is an early question",
    text: "Services need starting prices and ready-made packages that are easy to compare.",
  },
  {
    number: "03",
    title: "Trust without exposing clients",
    text: "Clients rarely want their story published in full. A new visitor who sees every detail of past clients may fear the same for their own. So reviews and case cards show the result without company names.",
  },
  {
    number: "04",
    title: "A way to get in touch everywhere",
    text: "Whatever page a visitor lands on, the next step has to be close.",
  },
  {
    number: "05",
    title: "Three languages, two first",
    text: "Three languages are planned. The MVP ships English and Russian, Ukrainian is in progress and marked as coming soon in the language menu. One layout has to hold texts of different length.",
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

export function ViseoriChallenge() {
  return (
    <article id="challenge" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>02 · Challenge</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          Five things the site had to get right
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
