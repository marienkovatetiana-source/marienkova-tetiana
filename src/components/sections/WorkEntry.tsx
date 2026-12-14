import Image from "next/image";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Tag } from "@/components/Tag";
import { WorkCard } from "@/components/WorkCard";
import { cardProps, type Work } from "@/lib/work";
import { Reveal } from "./Reveal";
import { WorkText } from "./WorkMarkdoc";

/**
 * A case page drawn from one entry of the Keystatic admin: the facts, the
 * cover, the text with pictures in the order of the admin, and other work below.
 */
export function WorkEntry({
  work,
  others,
  preview = false,
}: {
  work: Work;
  others: Work[];
  /** The draft preview: the text of a draft is read too. */
  preview?: boolean;
}) {
  return (
    <>
      <article className="flex flex-col gap-8 pb-section pt-8 md:pt-section">
        <header className="flex flex-col gap-6">
          <Badge>Case study</Badge>
          <h1 className="font-display text-hero text-ink md:text-display">
            {work.title}
          </h1>
          <p className="font-text text-lead text-ink-muted">{work.summary}</p>
          <dl className="flex flex-wrap gap-x-8 gap-y-4">
            <div>
              <dt className="font-display text-label text-ink-muted">Role</dt>
              <dd className="font-text text-body text-ink">{work.role}</dd>
            </div>
            <div>
              <dt className="font-display text-label text-ink-muted">Year</dt>
              <dd className="font-text text-body text-ink">{work.year}</dd>
            </div>
          </dl>
          <ul className="flex flex-wrap gap-2">
            {work.tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
        </header>
        <Image
          src={work.cover.src}
          width={work.cover.width}
          height={work.cover.height}
          alt={work.coverAlt}
          priority
          sizes="(min-width: 1280px) 1136px, 100vw"
          className="h-auto w-full rounded-card bg-line"
        />
        <div className="lg:w-2/3">
          <WorkText slug={work.slug} preview={preview} />
        </div>
      </article>
      {others.length > 0 ? (
        <section
          id="other-work"
          aria-labelledby="other-work-title"
          className="flex flex-col gap-8 pb-section"
        >
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div id="other-work-title">
              <Badge as="h2">Other work</Badge>
            </div>
            <Button
              href="/work"
              variant="secondary"
              className="w-full md:w-auto"
            >
              All work
            </Button>
          </Reveal>
          <ul className="grid gap-6 lg:grid-cols-2">
            {others.map((other) => (
              <li key={other.slug}>
                <WorkCard layout="sheet" {...cardProps(other)} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
