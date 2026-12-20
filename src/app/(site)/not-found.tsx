import type { Metadata } from "next";
import { NotFoundSection } from "@/components/sections/NotFoundSection";

export const metadata: Metadata = { title: "Page not found" };

// A missing or draft case: shown inside the site layout.
export default function NotFound() {
  return <NotFoundSection />;
}
