import Markdoc, { type Config, type Node } from "@markdoc/markdoc";
import Image from "next/image";
import React from "react";
import type { ReactNode } from "react";
import { cacheTag } from "next/cache";
import { getCaseContent, readImage } from "@/lib/work";

// How the text of a case from the admin is drawn: the design system's type
// sizes and colours for every kind of block, in the order of the admin.

async function Picture({ src, alt }: { src: string; alt?: string }) {
  // The real size of the file keeps a picture of any shape from breaking the page.
  const image = src.startsWith("/") ? await readImage(src) : null;
  if (!image) return null;
  return (
    <Image
      src={image.src}
      width={image.width}
      height={image.height}
      alt={alt ?? ""}
      sizes="(min-width: 1024px) 66vw, 100vw"
      className="h-auto w-full rounded-card bg-line"
    />
  );
}

const link =
  "rounded-control text-ink underline hover:text-accent-deep outline-ink focus-visible:outline-2 focus-visible:outline-offset-2";

// Markdoc hands lowercase tags (h2, p) to the browser as they are, so every
// block is renamed with a capital letter and drawn by a component below.
const nodes = {
  document: { ...Markdoc.nodes.document, render: "Document" },
  heading: {
    ...Markdoc.nodes.heading,
    transform: (node: Node, config: Config) =>
      new Markdoc.Tag(
        "Heading",
        { level: node.attributes.level },
        node.transformChildren(config),
      ),
  },
  paragraph: { ...Markdoc.nodes.paragraph, render: "Paragraph" },
  list: {
    ...Markdoc.nodes.list,
    transform: (node: Node, config: Config) =>
      new Markdoc.Tag(
        "List",
        { ordered: node.attributes.ordered },
        node.transformChildren(config),
      ),
  },
  item: { ...Markdoc.nodes.item, render: "Item" },
  blockquote: { ...Markdoc.nodes.blockquote, render: "Quote" },
  hr: { ...Markdoc.nodes.hr, render: "Divider" },
  link: { ...Markdoc.nodes.link, render: "Link" },
  image: { ...Markdoc.nodes.image, render: "Picture" },
};

const components = {
  Document: ({ children }: { children?: ReactNode }) => (
    <div className="flex flex-col gap-6">{children}</div>
  ),
  Heading: ({ level, children }: { level: number; children?: ReactNode }) =>
    level <= 2 ? (
      <h2 className="font-display text-section text-ink">{children}</h2>
    ) : (
      <h3 className="font-display text-heading text-ink">{children}</h3>
    ),
  Paragraph: ({ children }: { children?: ReactNode }) => (
    <p className="font-text text-body text-ink">{children}</p>
  ),
  List: ({
    ordered,
    children,
  }: {
    ordered?: boolean;
    children?: ReactNode;
  }) => {
    const Tag = ordered ? "ol" : "ul";
    return (
      <Tag
        className={`flex flex-col gap-2 pl-6 font-text text-body text-ink ${ordered ? "list-decimal" : "list-disc"}`}
      >
        {children}
      </Tag>
    );
  },
  Item: ({ children }: { children?: ReactNode }) => <li>{children}</li>,
  Quote: ({ children }: { children?: ReactNode }) => (
    <blockquote className="flex flex-col gap-2 rounded-card bg-surface p-6 font-text text-lead text-ink">
      {children}
    </blockquote>
  ),
  Divider: () => <hr className="border-line" />,
  Link: ({ href, children }: { href?: string; children?: ReactNode }) => (
    <a href={href} className={link}>
      {children}
    </a>
  ),
  Picture,
};

function WorkMarkdoc({ content }: { content: Node }) {
  const tree = Markdoc.transform(content, { nodes });
  return Markdoc.renderers.react(tree, React, { components });
}

/** The text of one case from the admin. Cached, so the page stays static. */
export async function WorkText({
  slug,
  preview = false,
}: {
  slug: string;
  preview?: boolean;
}) {
  "use cache";
  cacheTag("work");
  const content = await getCaseContent(slug, preview);
  return content ? <WorkMarkdoc content={content} /> : null;
}

/**
 * A part of the case text that stands between the ready blocks of a full case
 * page: the paragraphs and pictures from place `from` up to `to` (not included).
 */
export async function WorkTextPart({
  slug,
  from,
  to,
  preview = false,
}: {
  slug: string;
  from: number;
  to: number;
  preview?: boolean;
}) {
  "use cache";
  cacheTag("work");
  const content = await getCaseContent(slug, preview);
  if (!content) return null;
  const part = new Markdoc.Ast.Node(
    "document",
    {},
    content.children.slice(from, to),
  );
  return <WorkMarkdoc content={part} />;
}
