import { ApproachStack } from "./ApproachStack";

export function ApproachSection() {
  return (
    // From `md` the pause after the stack already gives the bottom spacing.
    <section id="approach" className="scroll-mt-section pb-section md:pb-0">
      <ApproachStack />
    </section>
  );
}
