"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { currentPath, Navigation } from "./Navigation";
import type { NavigationItem } from "./Navigation";

export interface HeaderProps {
  /**
   * `id` шапки, щоб на неї можна було послатися якорем.
   */
  id?: string;
  /**
   * Ім'я або назва бренду.
   */
  brandName: string;
  /**
   * Аватар біля імені. Імпортуй картинку з теки `assets`.
   */
  avatar: StaticImageData;
  /**
   * Куди веде клік по бренду.
   * @default "/"
   */
  brandHref?: string;
  /**
   * Кнопки праворуч (наприклад, LinkedIn і Resume). На вузькому екрані
   * переходять у згорнуте меню.
   */
  actions?: ReactNode;
  /**
   * Пункти меню, якщо на сторінці вони інші, ніж за замовчуванням.
   */
  navItems?: NavigationItem[];
  /**
   * `id` активного пункту меню (див. `Navigation`).
   */
  navActiveId?: string;
}

/**
 * Шапка сайту: бренд (аватар і ім'я), навігація, кнопки дій. Липка,
 * з ефектом матового скла (`bg-canvas` з прозорістю й `backdrop-blur-glass`).
 * Ховається при прокручуванні вниз і з'являється при прокручуванні вгору
 * чи коли на неї переходить фокус.
 */
export function Header({
  id,
  brandName,
  avatar,
  brandHref = "/",
  actions,
  navItems,
  navActiveId,
}: HeaderProps) {
  const [hidden, setHidden] = useState(false);
  const path = currentPath(usePathname());

  useEffect(() => {
    let lastY = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      if (y === lastY) return;
      // Near the top of the page the header always stays.
      setHidden(y > lastY && y > 96);
      lastY = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      id={id}
      onFocus={() => setHidden(false)}
      className={`sticky top-4 z-10 mx-4 mt-4 transition-all motion-reduce:transition-none lg:mx-auto lg:w-max lg:max-w-full ${
        hidden ? "pointer-events-none -translate-y-full opacity-0" : ""
      }`}
    >
      <div className="flex items-center justify-between gap-6 rounded-card border border-line bg-canvas/60 px-3 py-2 backdrop-blur-glass lg:justify-start">
        <Link
          href={brandHref}
          aria-current={brandHref === path ? "page" : undefined}
          className="flex items-center gap-3 rounded-control font-display text-label text-ink outline-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <Image
            src={avatar}
            alt=""
            className="aspect-avatar h-8 w-8 rounded-control object-cover"
          />
          <span>{brandName}</span>
        </Link>
        <Navigation
          items={navItems}
          activeId={navActiveId}
          menuActions={actions}
        />
        {actions ? (
          <div className="hidden items-center gap-2 lg:flex">{actions}</div>
        ) : null}
      </div>
    </header>
  );
}
