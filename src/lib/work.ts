// Reads the cases written in the Keystatic admin (src/content/work/*.mdoc).
// Only published cases (draft off) are returned, sorted by the Order field.
import { createReader } from "@keystatic/core/reader";
import type { Metadata } from "next";
import { cacheTag } from "next/cache";
import path from "node:path";
import sharp from "sharp";
import config from "../../keystatic.config";
import { pageMetadata } from "./seo";

const reader = createReader(process.cwd(), config);

export interface WorkImage {
  src: string;
  width: number;
  height: number;
}

export interface Work {
  slug: string;
  title: string;
  role: string;
  year: number;
  order: number;
  tags: string[];
  summary: string;
  cover: WorkImage;
  coverAlt: string;
  /** The picture of the link preview; null when the entry has none. */
  ogImage: WorkImage | null;
  /** The card colour follows the place in the list, in a loop. */
  tone: "surface" | "accent" | "ink";
}

const tones = ["surface", "accent", "ink"] as const;

/** The real size of a picture in public/, so next/image can reserve room. */
export async function readImage(src: string): Promise<WorkImage | null> {
  try {
    const { width, height } = await sharp(
      path.join(process.cwd(), "public", src),
    ).metadata();
    if (!width || !height) return null;
    return { src, width, height };
  } catch {
    return null;
  }
}

/** The cases first by Order; drafts only when the preview asks for them. */
async function loadWorks(withDrafts: boolean): Promise<Work[]> {
  const entries = await reader.collections.work.all();
  const published = entries
    .filter(({ entry }) => withDrafts || !entry.draft)
    .sort((a, b) => a.entry.order - b.entry.order);
  return Promise.all(
    published.map(async ({ slug, entry }, index) => {
      const cover = entry.cover ? await readImage(entry.cover) : null;
      // A card without a cover would be a hole in the page: stop the build.
      if (!cover)
        throw new Error(`The cover of "${slug}" is missing or unreadable.`);
      return {
        slug,
        title: entry.title,
        role: entry.role,
        year: entry.year,
        order: entry.order,
        tags: [...entry.tags],
        summary: entry.summary,
        cover,
        coverAlt: entry.coverAlt,
        ogImage: entry.ogImage ? await readImage(entry.ogImage) : null,
        tone: tones[index % tones.length],
      };
    }),
  );
}

/** Published cases, first by Order. */
export async function getWorks(): Promise<Work[]> {
  "use cache";
  cacheTag("work");
  return loadWorks(false);
}

/**
 * One published case, or null: a draft or an unknown address is not found.
 * In the preview (`preview` is true) a draft is found as well.
 */
export async function getWork(
  slug: string,
  preview = false,
): Promise<Work | null> {
  "use cache";
  cacheTag("work");
  const works = await loadWorks(preview);
  return works.find((work) => work.slug === slug) ?? null;
}

/** The case after this one in the list; the last one leads back to the first. */
export async function getNextWork(slug: string): Promise<Work | null> {
  "use cache";
  cacheTag("work");
  const works = await getWorks();
  const index = works.findIndex((work) => work.slug === slug);
  if (index === -1 || works.length < 2) return null;
  return works[(index + 1) % works.length];
}

/** The text of a case: a Markdoc document, drawn in order by the page. */
export async function getCaseContent(slug: string, preview = false) {
  const entry = await reader.collections.work.read(slug);
  if (!entry || (entry.draft && !preview)) return null;
  const { node } = await entry.caseText();
  return node;
}

interface BlockCell {
  label: string;
  title: string;
  description: string;
}

interface BlockPicture {
  image: string;
  imageAlt: string;
}

/** The ready blocks of a case page, filled in the admin. */
export interface CaseBlocks {
  overview: { title: string; text: string };
  challenge: { problems: { title: string; text: string }[] };
  process: {
    steps: {
      title: string;
      text: string;
      image?: string;
      imageAlt?: string;
      dark?: boolean;
      codeLabel?: string;
      code?: string;
    }[];
  };
  decisions: {
    cells: BlockCell[];
    checksTitle?: string;
    checks?: BlockCell[];
    checksColumns?: "2" | "3";
  };
  solution: {
    title: string;
    lead: string;
    scenes: { title: string; caption: string }[];
    results?: BlockCell[];
    comparisonTitle?: string;
    comparison?: (BlockPicture & { caption: string })[];
    comparisonNote?: string;
  };
  uikit: {
    lead: string;
    colors: { name: string; value: string }[];
    colorColumns: "2" | "3";
    type: BlockPicture & {
      rounded?: boolean;
      headingNote: string;
      sample: string;
      textNote: string;
    };
    pieces: (BlockPicture & {
      label: string;
      caption?: string;
      wide?: boolean;
      scrollLabel?: string;
      rounded?: boolean;
    })[];
    result?: BlockCell[];
    accessibility: BlockCell[];
  };
}

/**
 * The blocks (overview, challenge, process, decisions, solution, uikit) of the case text, by name. A page
 * that needs a block the admin does not have stops the build: better than a hole.
 */
export async function getCaseBlocks(
  slug: string,
  preview = false,
): Promise<CaseBlocks> {
  "use cache";
  cacheTag("work");
  const content = await getCaseContent(slug, preview);
  const found: Record<string, unknown> = {};
  for (const child of content?.children ?? []) {
    if (child.type === "tag" && child.tag) found[child.tag] = child.attributes;
  }
  for (const name of [
    "overview",
    "challenge",
    "process",
    "decisions",
    "solution",
    "uikit",
  ]) {
    if (!found[name])
      throw new Error(`The case "${slug}" has no "${name}" block in the admin.`);
  }
  return found as unknown as CaseBlocks;
}

/** Title, description and link preview of a case from its Keystatic entry. */
export function workMetadata(work: Work): Metadata {
  return pageMetadata({
    title: work.title,
    description: work.summary,
    path: `/work/${work.slug}`,
    // No picture in the OG field: the shared one is used.
    image: work.ogImage
      ? { ...work.ogImage, url: work.ogImage.src, alt: work.coverAlt }
      : null,
  });
}

/** The card props that WorkCard takes. */
export function cardProps(work: Work) {
  return {
    title: work.title,
    description: work.summary,
    role: work.role,
    year: work.year,
    cover: work.cover,
    coverAlt: work.coverAlt,
    href: `/work/${work.slug}`,
    tags: work.tags,
    tone: work.tone,
  };
}
