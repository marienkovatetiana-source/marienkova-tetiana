import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { GraphicSection } from "@/components/sections/GraphicSection";

export const metadata: Metadata = pageMetadata({
  title: "Brand and graphic design",
  description:
    "Brand and graphic design by Tetiana Marienkova: logos, workwear and truck branding, price lists, business cards and flyers.",
  path: "/graphic",
});

export default function Graphic() {
  return <GraphicSection />;
}
