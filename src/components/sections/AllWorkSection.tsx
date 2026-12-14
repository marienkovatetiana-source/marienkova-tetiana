import { HeroIntro } from "@/components/motion/HeroIntro";
import { cardProps, getWorks } from "@/lib/work";
import { WorkStack } from "./WorkStack";

// The page of all projects: the home page's work section as a page of its own.
// The cases come from the Keystatic admin; drafts are not in the list.
export async function AllWorkSection() {
  const works = (await getWorks()).map(cardProps);
  return (
    <HeroIntro id="all-work" className="py-8 md:py-section">
      <WorkStack
        works={works}
        label="All projects"
        headingAs="h1"
        fan={false}
      />
    </HeroIntro>
  );
}
