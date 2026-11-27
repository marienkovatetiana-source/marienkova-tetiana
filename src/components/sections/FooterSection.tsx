import { Button } from "@/components/Button";
import { emailHref, linkedinHref, telegramHref } from "./links";

const contacts = [
  { label: "Email", href: emailHref },
  { label: "LinkedIn", href: linkedinHref },
  { label: "Telegram", href: telegramHref },
];

export function FooterSection() {
  return (
    <footer
      id="footer"
      className="mx-auto flex max-w-page flex-col items-start gap-4 px-4 py-8 md:px-8 lg:flex-row lg:items-center lg:justify-between"
    >
      <p className="flex flex-col gap-2 font-display text-label text-ink lg:flex-row lg:gap-3">
        <span>Tetiana Marienkova</span>
        <span className="text-ink-muted">© 2026</span>
      </p>
      <ul className="flex flex-col items-start gap-2 lg:flex-row">
        {contacts.map((contact) => (
          <li key={contact.label}>
            <Button href={contact.href} variant="ghost">
              {contact.label}
            </Button>
          </li>
        ))}
      </ul>
      <Button href="#top" variant="secondary">
        <span aria-hidden="true">↑</span> Back to top
      </Button>
    </footer>
  );
}
