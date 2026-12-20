import { Button } from "@/components/Button";
import type { CaseStudy } from "@/data/cases/types";
import { Reveal } from "../Reveal";

export function CaseNight({
  statement,
  demo,
}: Pick<CaseStudy, "statement" | "demo">) {
  return (
    <section id="case-night" className="pb-section">
      <Reveal className="surface-night flex flex-col gap-8 rounded-card p-8 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-3xl font-display text-section text-ink md:text-display">
          {statement}
        </p>
        <Button
          href={demo.href}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          size="lg"
          arrow
          className="w-full flex-none whitespace-nowrap lg:w-auto"
        >
          {demo.label ?? "Visit online demo"}
        </Button>
      </Reveal>
    </section>
  );
}
