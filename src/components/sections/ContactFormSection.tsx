import { Badge } from "@/components/Badge";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";

/** The same form as on the homepage, under its own heading. */
export function ContactFormSection() {
  return (
    <section
      id="contact-form"
      className="flex scroll-mt-section flex-col gap-6 pb-section lg:flex-row lg:items-start lg:gap-8"
    >
      <div className="lg:w-1/3">
        <Reveal className="flex flex-col gap-6">
          <Badge as="h2">Or write to me here</Badge>
        </Reveal>
      </div>
      <div className="w-full md:w-2/3 lg:w-1/2">
        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
