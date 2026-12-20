import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { CasePage } from "@/components/sections/case/CasePage";
import { WorkEntry } from "@/components/sections/WorkEntry";
import { codeCases } from "@/data/cases/registry";
import type { CaseRender } from "@/data/cases/types";
import { getAdminSections, withScenes } from "@/lib/caseSections";
import { getWork, getWorks, workMetadata } from "@/lib/work";

// Every case page is drawn from its entry in the Keystatic admin. A case that
// has a hero, a project card and device scenes in the code (see
// data/cases/registry.ts) gets the full case page; any other case gets the plain
// page with the text and pictures in the order of the admin.

// The page waits for its address: a draft or an unknown slug must answer with a
// real 404, so the route is not drawn ahead as an instant shell.
export const instant = false;

export async function generateStaticParams() {
  // Drafts are not in the list, so they are not built.
  const works = await getWorks();
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const preview = (await draftMode()).isEnabled;
  const work = await getWork(slug, preview);
  // The tab of a missing case says so too, like the 404 page.
  if (!work) return { title: "Page not found | Tetiana Marienkova" };
  // A preview of a draft is never for search engines.
  return preview
    ? { ...workMetadata(work), robots: { index: false, follow: false } }
    : workMetadata(work);
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const preview = (await draftMode()).isEnabled;
  const work = await getWork(slug, preview);
  // A draft (outside the preview) or an unknown address: the page is not found.
  if (!work) notFound();
  const code = codeCases[slug];
  if (code) {
    const { solution, ...sections } = await getAdminSections(slug, preview);
    const study: CaseRender = {
      ...code.study,
      ...sections,
      ...(solution ? { solution: withScenes(solution, code.frames) } : {}),
    };
    return <CasePage study={study} slug={slug} preview={preview} />;
  }
  const others = (await getWorks()).filter((other) => other.slug !== slug);
  return <WorkEntry work={work} others={others} preview={preview} />;
}
