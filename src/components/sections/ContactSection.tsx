import Link from "next/link";
import { Badge } from "@/components/Badge";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="flex scroll-mt-section flex-col gap-6 pb-section lg:flex-row lg:items-start lg:gap-8"
    >
      <div className="lg:w-1/3">
        <Reveal className="flex flex-col gap-6">
          <Badge as="h2">Tell me about the role or project</Badge>
        </Reveal>
      </div>
      <div className="w-full md:w-2/3 lg:w-1/2">
        <Reveal className="flex flex-col gap-4">
          <ContactForm />
          <p className="font-text text-caption text-ink-muted">
            Other ways to get in touch are on the{" "}
            <Link
              href="/contact"
              className="rounded-control text-ink underline outline-ink hover:text-accent-deep focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Contact page
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
