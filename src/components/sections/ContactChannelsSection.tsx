import { Button } from "@/components/Button";
import { CopyEmailButton } from "./CopyEmailButton";
import {
  contactEmail,
  emailHref,
  githubHref,
  linkedinHref,
  resumeHref,
  telegramHref,
} from "./links";
import { Reveal } from "./Reveal";

const profiles = [
  { label: "LinkedIn", href: linkedinHref },
  { label: "Telegram", href: telegramHref },
  { label: "GitHub", href: githubHref },
];

export function ContactChannelsSection() {
  return (
    <section id="contact-channels" className="scroll-mt-section pb-section">
      <Reveal>
        <ul className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-center">
          <li>
            <a
              href={emailHref}
              className="inline-block rounded-control py-2 font-display text-body text-ink underline outline-ink hover:text-accent-deep focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {contactEmail}
            </a>
          </li>
          <li>
            <CopyEmailButton email={contactEmail} />
          </li>
          {profiles.map((profile) => (
            <li key={profile.label}>
              {/* Profiles open in a new tab, so the portfolio stays open. */}
              <Button
                href={profile.href}
                variant="ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                {profile.label}
              </Button>
            </li>
          ))}
          <li>
            <Button href={resumeHref} variant="ghost">
              Resume (PDF)
            </Button>
          </li>
        </ul>
      </Reveal>
    </section>
  );
}
