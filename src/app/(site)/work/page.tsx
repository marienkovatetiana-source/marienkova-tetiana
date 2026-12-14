import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AllWorkSection } from "@/components/sections/AllWorkSection";

export const metadata: Metadata = pageMetadata({
  title: "UI/UX case studies",
  description:
    "UI/UX and web design case studies: websites for a beauty studio, a road freight company and a digital agency, from design to code.",
  path: "/work",
});

export default function Work() {
  return <AllWorkSection />;
}
