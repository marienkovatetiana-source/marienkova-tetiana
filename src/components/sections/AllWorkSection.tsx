import { WorkStack } from "./WorkStack";
import { works } from "./works";

// The page of all projects: the home page's work section as a page of its own.
export function AllWorkSection() {
  return (
    <section id="all-work" className="py-8 md:py-section">
      <WorkStack
        works={works}
        label="All projects"
        headingAs="h1"
        fan={false}
      />
    </section>
  );
}
