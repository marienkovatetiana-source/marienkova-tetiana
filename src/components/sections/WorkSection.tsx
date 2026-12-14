import { Button } from "@/components/Button";
import { cardProps, getWorks } from "@/lib/work";
import { WorkStack } from "./WorkStack";

// The cases come from the Keystatic admin; the home page shows the first three.
export async function WorkSection() {
  const works = (await getWorks()).slice(0, 3).map(cardProps);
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
