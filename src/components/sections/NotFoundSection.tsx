import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";

/** What the 404 page says, for a wrong address and for a missing case. */
export function NotFoundSection() {
  return (
    <section
      id="not-found"
      className="flex flex-col items-start gap-6 py-section"
    >
      <Badge>404</Badge>
      <h1 className="font-display text-hero text-ink md:text-display">
        This page does not exist
      </h1>
      <p className="font-text text-body text-ink-muted md:text-lead">
        The link may be old, or the address has a typo.
      </p>
      <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
        <Button href="/" size="lg" arrow className="w-full md:w-auto">
          Home page
        </Button>
        <Button
          href="/work"
          variant="secondary"
          size="lg"
          className="w-full md:w-auto"
        >
          All work
        </Button>
      </div>
    </section>
  );
}
