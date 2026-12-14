// Page metadata in one place: the title of the tab, the description and the
// link preview (Open Graph). A page that sets its own `openGraph` replaces the
// one from the layout completely, so every page gets the site name and the
// picture from here.
import type { Metadata } from "next";

const siteName = "Tetiana Marienkova";

/** The picture for any page that has none of its own: public/og-default.jpg. */
export const defaultShareImage = {
  url: "/og-default.jpg",
  width: 1200,
  height: 627,
  alt: "Tetiana Marienkova, UI/UX Designer and Web Developer, bytetiana.com",
};

export interface ShareImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

/**
 * Title, description and link preview of one page.
 * `title` is the name of the page; the tab gets it with the name of the site,
 * the link preview gets it as it is (the site name is shown there already).
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  /** Address of the page without the domain, for example `/about`. */
  path: string;
  image?: ShareImage | null;
}): Metadata {
  return {
    title: `${title} | ${siteName}`,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url: path,
      images: [image ?? defaultShareImage],
    },
  };
}
