import { Badge } from "@/components/Badge";

export function AboutSection() {
  return (
    <section id="about" className="flex scroll-mt-section flex-col gap-6 pb-section">
      <Badge as="h2">About me</Badge>
      {/* TODO: replace the placeholder with the real "About me" text. */}
      <p className="font-text text-body text-ink md:w-2/3 lg:w-1/2">
        A short story about me and the way I work is coming soon.
      </p>
    </section>
  );
}
