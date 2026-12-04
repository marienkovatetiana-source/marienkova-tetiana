import { Button } from "@/components/Button";
import { WorkStack } from "./WorkStack";
import { works } from "./works";

// TODO: from the fourth project on, the home page shows only the selected three.
export function WorkSection() {
  return (
    <section
      id="work"
      className="flex scroll-mt-section flex-col gap-6 pb-section"
    >
      <WorkStack works={works} />
      <div className="flex flex-col md:items-start">
        <Button href="/work" variant="secondary" className="w-full md:w-auto">
          All work
        </Button>
      </div>
    </section>
  );
}
