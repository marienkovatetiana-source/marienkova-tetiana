import type { Metadata } from "next";
import { Suspense } from "react";
import { FooterSection } from "@/components/sections/FooterSection";
import { GridField } from "@/components/sections/GridField";
import { NavSection } from "@/components/sections/NavSection";
import { NotFoundSection } from "@/components/sections/NotFoundSection";
import { dmSans, inter } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found | Tetiana Marienkova",
  description: "This page does not exist.",
};

// An address that no page matches. The app has two root layouts (the site and
// the admin), so this page brings its own html, styles, header and footer.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${dmSans.variable} ${inter.variable}`}>
      <body>
        <div className="relative isolate">
          <GridField />
          <Suspense>
            <NavSection />
          </Suspense>
          <main className="mx-auto max-w-page px-4 md:px-8">
            <NotFoundSection />
          </main>
          <FooterSection />
        </div>
      </body>
    </html>
  );
}
