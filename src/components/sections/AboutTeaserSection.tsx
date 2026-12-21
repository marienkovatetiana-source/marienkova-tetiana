import Link from "next/link";
import { Badge } from "@/components/Badge";
import { Reveal } from "./Reveal";

/** A short word about me on the homepage; the rest is on /about. */
export function AboutTeaserSection() {
  return (
    <section
      id="about"
      className="flex scroll-mt-section flex-col gap-6 pb-section lg:flex-row lg:items-start lg:gap-8"
    >
      <div className="lg:w-1/3">
        <Reveal className="flex flex-col gap-6">
          <Badge as="h2">About me</Badge>
        </Reveal>
      </div>
      <div className="w-full md:w-2/3 lg:w-1/2">
        <Reveal className="flex flex-col items-start gap-4">
          <p className="font-text text-body text-ink">
            I moved from content creation in Belgium to UX/UI design, and then
            started learning to code. Today I design websites and code them
            myself, from my new home in Lithuania.
          </p>
          <Link
            href="/about"
            className="rounded-control py-3 font-display text-body text-ink underline outline-ink hover:text-accent-deep focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            More about me
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
