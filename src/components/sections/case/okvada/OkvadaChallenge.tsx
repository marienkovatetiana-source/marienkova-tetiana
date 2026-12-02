import { Badge } from "@/components/Badge";
import { StackCard } from "@/components/StackCard";
import { Reveal } from "../../Reveal";

const problems = [
  {
    number: "01",
    title: "Trust before price",
    text: "A business client checks the fleet, the insurance and the certificates before writing. The site shows them in the first screens and has no price calculator.",
  },
  {
    number: "02",
    title: "Two audiences",
    text: "Clients and drivers come with different questions, on different devices. Each gets a path of its own.",
  },
  {
    number: "03",
    title: "A vacancy list is one long block of text",
    text: "Once every benefit and every answer is written out, a list of requirements stops being readable, and most drivers read it on a phone.",
  },
  {
    number: "04",
    title: "One short way to get in touch",
    text: "One form, with a promise of a reply within two business hours. Outside working hours the thank-you page says so.",
  },
  {
    number: "05",
    title: "Two languages",
    text: "German-speaking clients are an important audience. The site is in English and German, and a native speaker reviewed the German.",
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
