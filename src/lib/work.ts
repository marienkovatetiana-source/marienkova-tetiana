// Reads the cases written in the Keystatic admin (src/content/work/*.mdoc).
// Only published cases (draft off) are returned, sorted by the Order field.
import { createReader } from "@keystatic/core/reader";
import type { Node as MarkdocNode } from "@markdoc/markdoc";
import type { Metadata } from "next";
import { cacheTag } from "next/cache";
import path from "node:path";
import sharp from "sharp";
import config from "../../keystatic.config";
import type { CaseSegment, SectionName } from "@/data/cases/types";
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
  /** The cover is a laptop on a transparent background, drawn without the plate. */
  coverMockup: boolean;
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
        coverMockup: entry.coverMockup,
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
  overview?: { title: string; text: string };
  challenge?: { problems: { title: string; text: string }[] };
  process?: {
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
  decisions?: {
    cells: BlockCell[];
    options?: {
      label: string;
      title: string;
      steps: string[];
      points?: string[];
      chosen?: boolean;
    }[];
    optionsColors?: {
      ink?: string;
      accent?: string;
      accentText?: string;
      surface?: string;
      line?: string;
      card?: string;
      step?: string;
      stepText?: string;
    };
    optionsNote?: string;
    checksTitle?: string;
    checks?: BlockCell[];
    checksColumns?: "2" | "3";
  };
  solution?: {
    title: string;
    lead: string;
    scenes: { title: string; caption: string }[];
    results?: BlockCell[];
    comparisonTitle?: string;
    comparison?: (BlockPicture & { caption: string })[];
    comparisonNote?: string;
  };
  changes?: {
    title: string;
    rows: { topic: string; planned: string; now: string; why: string }[];
  };
  beforeafter?: {
    title: string;
    figures: (BlockPicture & { caption: string })[];
    note?: string;
  };
  ai?: {
    title: string;
    tools: BlockCell[];
    prompts: { title: string; prompt: string; got: string; changed: string }[];
    note?: string;
    misses: BlockCell[];
  };
  results?: { title: string; cells: BlockCell[] };
  uikit?: {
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

const sectionNames: SectionName[] = [
  "overview",
  "challenge",
  "process",
  "decisions",
  "solution",
  "uikit",
  "changes",
  "beforeafter",
  "ai",
  "results",
];

/** A paragraph with nothing in it: the editor leaves one at the end. */
function isEmpty(node: MarkdocNode): boolean {
  return (
    node.type === "paragraph" &&
    node.children.every(
      (inline) => inline.type === "inline" && inline.children.length === 0,
    )
  );
}

/**
 * The text of a case in the order of the admin: the ready blocks (overview,
 * challenge, process, decisions, solution, uikit) with their data, and the free
 * text and pictures that stand between them. A block that is not in the text is
 * not on the page; a block put in twice counts once, the first.
 */
export async function getCaseBlocks(
  slug: string,
  preview = false,
): Promise<{ blocks: CaseBlocks; segments: CaseSegment[] }> {
  "use cache";
  cacheTag("work");
  const content = await getCaseContent(slug, preview);
  const children = content?.children ?? [];
  const blocks: Record<string, unknown> = {};
  const segments: CaseSegment[] = [];
  let from = 0;
  const flush = (to: number) => {
    const part = children.slice(from, to);
    if (part.some((node) => !isEmpty(node)))
      segments.push({ kind: "text", from, to });
  };
  children.forEach((child, index) => {
    const name = child.tag as SectionName | undefined;
    if (child.type !== "tag" || !name || !sectionNames.includes(name)) return;
    flush(index);
    from = index + 1;
    if (name in blocks) return;
    blocks[name] = child.attributes;
    segments.push({ kind: "block", name });
  });
  flush(children.length);
  if (!Object.keys(blocks).length)
    throw new Error(`The case "${slug}" has no ready block in the admin.`);
  return { blocks: blocks as CaseBlocks, segments };
}

// A share picture replaced under the same file name: social networks keep the
// old one until its address changes.
const shareImageVersions: Record<string, string> = {
  "plantin-beauty": "?v=2",
};

/** Title, description and link preview of a case from its Keystatic entry. */
export function workMetadata(work: Work): Metadata {
  return pageMetadata({
    title: work.title,
    description: work.summary,
    path: `/work/${work.slug}`,
    // No picture in the OG field: the shared one is used.
    image: work.ogImage
      ? {
          ...work.ogImage,
          url: `${work.ogImage.src}${shareImageVersions[work.slug] ?? ""}`,
          alt: work.coverAlt,
        }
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
    mockup: work.coverMockup,
    href: `/work/${work.slug}`,
    tags: work.tags,
    tone: work.tone,
  };
}
