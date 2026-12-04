import { Badge } from "@/components/Badge";
import { StackCard } from "@/components/StackCard";
import { Reveal } from "./Reveal";

const points = [
  {
    title: "You see it working",
    text: "I show you a live page you can open and scroll.",
  },
  {
    title: "I suggest, you decide",
    text: "If I disagree, I offer another option and explain why.",
  },
  {
    title: "I learn what a project needs",
    text: "I started coding after design, and I now build the sites I design.",
  },
];

export function AboutHowSection() {
  return (
    <section
      id="how"
      className="flex scroll-mt-section flex-col gap-6 pb-section"
    >
      <Reveal className="flex flex-col gap-6">
        <Badge>Working with me</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          What working with me looks like
        </h2>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {points.map((point, index) => (
          // From `md` to `lg` the third card spans both columns.
          <Reveal
            key={point.title}
            className={`flex flex-col ${index === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}
          >
            <StackCard {...point} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
