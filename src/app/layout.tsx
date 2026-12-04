import type { Metadata } from "next";
import { FooterSection } from "@/components/sections/FooterSection";
import { GridField } from "@/components/sections/GridField";
import { NavSection } from "@/components/sections/NavSection";
import { dmSans, inter } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  // Link previews (opengraph-image.jpg files) need full addresses.
  metadataBase: new URL("https://www.bytetiana.com"),
  openGraph: { type: "website", siteName: "Tetiana Marienkova" },
  title: "Tetiana Marienkova — UI/UX Designer & Web Developer",
  description:
    "I design and build websites for companies and entrepreneurs, so their services are easy to understand, find and choose online.",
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
      </body>
    </html>
  );
}
