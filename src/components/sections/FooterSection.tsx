import { Button } from "@/components/Button";
import {
  emailHref,
  githubHref,
  linkedinHref,
  telegramHref,
} from "./links";

const contacts = [
  { label: "Email", href: emailHref },
  { label: "LinkedIn", href: linkedinHref },
  { label: "Telegram", href: telegramHref },
  { label: "GitHub", href: githubHref },
];

export function FooterSection() {
  return (
    <footer id="footer" className="surface-night">
      <div className="mx-auto flex max-w-page flex-col items-start gap-4 px-4 py-8 md:px-8 lg:flex-row lg:items-center lg:justify-between">
        <p className="flex flex-col gap-2 font-display text-label text-ink">
          <span>Tetiana Marienkova</span>
          <span className="text-ink-muted">Based in Kaunas, Lithuania</span>
          <span className="text-ink-muted">Remote worldwide</span>
        </p>
        <ul className="flex flex-col items-start gap-2 lg:flex-row">
          {contacts.map((contact) => (
            <li key={contact.label}>
              <Button
                href={contact.href}
                variant="ghost"
                // Profiles open in a new tab, so the portfolio stays open.
                {...(contact.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {contact.label}
              </Button>
            </li>
          ))}
        </ul>
        <Button href="/#top" variant="secondary">
          <span aria-hidden="true">↑</span> Back to top
        </Button>
      </div>
    </footer>
  );
}
