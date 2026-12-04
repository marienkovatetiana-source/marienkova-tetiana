import { Button } from "@/components/Button";
import { Reveal } from "../Reveal";

export function CaseContact() {
  return (
    <section id="case-contact" className="scroll-mt-section pb-section">
      <Reveal className="flex flex-col gap-6 rounded-card bg-surface p-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-section text-ink md:text-display">
            Tell me about the role
          </h2>
          <p className="font-text text-body text-ink-muted">
            I&apos;ll reply within 24 hours.
          </p>
        </div>
        <Button
          href="/#contact"
          className="w-full flex-none whitespace-nowrap lg:w-auto"
        >
          Contact me about a role
        </Button>
      </Reveal>
    </section>
  );
}
