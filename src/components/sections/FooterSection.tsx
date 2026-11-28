import { Button } from "@/components/Button";

// The same places as in the header menu. Ways to get in touch are on /contact.
const pages = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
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
          {pages.map((page) => (
            <li key={page.label}>
              <Button href={page.href} variant="ghost">
                {page.label}
              </Button>
            </li>
          ))}
        </ul>
        {/* No leading slash: back to the top of the page you are on. */}
        <Button href="#top" variant="secondary">
          <span aria-hidden="true">↑</span> Back to top
        </Button>
      </div>
    </footer>
  );
}
