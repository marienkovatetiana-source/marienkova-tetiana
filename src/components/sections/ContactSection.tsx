import { Badge } from "@/components/Badge";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="flex scroll-mt-section flex-col gap-6 pb-section lg:flex-row lg:items-start lg:gap-8"
    >
      <div className="lg:w-1/3">
        <Badge as="h2">Tell me about the role</Badge>
      </div>
      <div className="w-full md:w-2/3 lg:w-1/2">
        <ContactForm />
      </div>
    </section>
  );
}
