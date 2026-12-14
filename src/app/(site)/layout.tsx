import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import type { Metadata } from "next";
import { ScrollPhotos } from "@/components/motion/ScrollPhotos";
import { FooterSection } from "@/components/sections/FooterSection";
import { GridField } from "@/components/sections/GridField";
import { NavSection } from "@/components/sections/NavSection";
import { PreviewBanner } from "@/components/sections/PreviewBanner";
import { defaultShareImage } from "@/lib/seo";
import { dmSans, inter } from "../fonts";
import "../globals.css";

const siteTitle = "Tetiana Marienkova — UI/UX Designer & Web Developer";
const siteDescription =
  "UI/UX designer and web developer in Lithuania. I design and code websites with a clear user path, from research to live front-end.";

export const metadata: Metadata = {
  // Link previews (opengraph-image.jpg files) need full addresses.
  metadataBase: new URL("https://www.bytetiana.com"),
  title: siteTitle,
  description: siteDescription,
  // The home page and any page without its own link preview use this one.
  openGraph: {
    type: "website",
    siteName: "Tetiana Marienkova",
    title: siteTitle,
    description: siteDescription,
    images: [defaultShareImage],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${inter.variable}`}>
      <body>
        <div className="relative isolate">
          <GridField />
          <NavSection />
          <main className="mx-auto max-w-page px-4 md:px-8">{children}</main>
          <FooterSection />
        </div>
        <ScrollPhotos />
        <Suspense>
          <PreviewBanner />
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
