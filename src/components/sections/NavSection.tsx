"use client";

import { usePathname } from "next/navigation";
import avatar from "@/assets/avatar.jpg";
import { Button } from "@/components/Button";
import { Header } from "@/components/Header";
import type { NavigationItem } from "@/components/Navigation";
import { currentPath } from "@/components/Navigation";
import { resumeHref } from "./links";

// On a case page the menu leads to the sections of the home page
// (the experience block lives on /about), and Work stays the current section.
const caseItems: NavigationItem[] = [
  { id: "work", label: "Work", href: "/#work" },
  { id: "services", label: "Services", href: "/#services" },
  { id: "process", label: "Process", href: "/#process" },
  { id: "experience", label: "Experience", href: "/about#experience" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function NavSection() {
  const onCasePage = currentPath(usePathname()).startsWith("/work/");

  return (
    <Header
      id="nav"
      brandName="Tetiana Marienkova"
      avatar={avatar}
      navItems={onCasePage ? caseItems : undefined}
      navActiveId={onCasePage ? "work" : undefined}
      actions={
        <Button href={resumeHref} variant="soft">
          Resume (PDF)
        </Button>
      }
    />
  );
}
