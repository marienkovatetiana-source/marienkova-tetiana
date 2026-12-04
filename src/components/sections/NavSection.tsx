"use client";

import { usePathname } from "next/navigation";
import avatar from "@/assets/avatar.jpg";
import { Button } from "@/components/Button";
import { Header } from "@/components/Header";
import { currentPath } from "@/components/Navigation";
import { experienceHref } from "./links";

export function NavSection() {
  // The menu is the same everywhere; on a case page Work stays the current section.
  const onCasePage = currentPath(usePathname()).startsWith("/work/");

  return (
    <Header
      id="nav"
      brandName="Tetiana Marienkova"
      avatar={avatar}
      navActiveId={onCasePage ? "work" : undefined}
      actions={
        <Button href={experienceHref} variant="soft">
          Resume
        </Button>
      }
    />
  );
}
