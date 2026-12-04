"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";

export interface NavigationItem {
  /** Стабільний ідентифікатор пункту; за ним визначається активний. */
  id: string;
  /** Текст пункту. */
  label: string;
  /** Адреса сторінки або якір (`/#contact`), куди веде пункт. */
  href: string;
}

export interface NavigationProps {
  /**
   * Пункти меню. За замовчуванням: Work (веде на сторінку `/work`), About (на `/about`), Contact (на `/contact`).
   */
  items?: NavigationItem[];
  /**
   * Додаткові дії у згорнутому меню під пунктами (наприклад, Resume і
   * LinkedIn). Від `lg` не показуються.
   */
  menuActions?: ReactNode;
  /**
   * `id` пункту, який вважається активним, незалежно від адреси. Потрібен
   * сторінкам, що належать до розділу, але мають іншу адресу (кейс робіт
   * позначає Work). Без нього активний пункт визначається за адресою.
   */
  activeId?: string;
}

const defaultItems: NavigationItem[] = [
  { id: "work", label: "Work", href: "/work" },
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "/contact" },
];

const focusRing =
  "outline-ink focus-visible:outline-2 focus-visible:outline-offset-2";

// With `trailingSlash` the path ends in a slash; item addresses do not.
export function currentPath(pathname: string | null) {
  return pathname?.replace(/(.)\/$/, "$1") ?? "";
}

// Matches the Tailwind `lg` breakpoint.
const wideScreen = "(min-width: 64rem)";

/**
 * Навігація сайту. На широкому екрані пункти стоять у ряд. На вузькому
 * меню згортається в кнопку; відкрите меню лежить поверх контенту, не
 * зсуває сторінку, а сторінка під ним не прокручується. Закривається клавішею Escape, кліком поза меню або
 * вибором пункту, а також коли змінюється адреса. Активний пункт — той,
 * чия адреса збігається з поточною сторінкою.
 */
export function Navigation({
  items = defaultItems,
  menuActions,
  activeId,
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const path = currentPath(usePathname());

  // A new address (also from the back button) closes the menu.
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    // The page under the open menu does not scroll.
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    // On a wide screen there is no collapsed menu, so close it.
    const media = window.matchMedia(wideScreen);
    function onWidthChange() {
      if (media.matches) setOpen(false);
    }

    media.addEventListener("change", onWidthChange);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      root.style.overflow = previousOverflow;
      media.removeEventListener("change", onWidthChange);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const panelClasses = [
    open
      ? "absolute right-0 top-full z-10 mt-2 flex w-max flex-col gap-2 rounded-card border border-line bg-canvas p-3"
      : "hidden",
    "lg:static lg:mt-0 lg:flex lg:w-auto lg:flex-row lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0",
  ].join(" ");

  return (
    <nav ref={rootRef} aria-label="Main" className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className={`group rounded-control border border-ink-muted bg-canvas p-4 text-ink transition-colors hover:border-accent hover:bg-accent lg:hidden ${focusRing}`}
      >
        {/* Which icon shows follows `aria-expanded`. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="h-4 w-4 group-aria-expanded:hidden"
        >
          <path d="M2 4h12M2 8h12M2 12h12" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="hidden h-4 w-4 group-aria-expanded:block"
        >
          <path d="M3 3l10 10M13 3L3 13" />
        </svg>
      </button>

      <div className={panelClasses}>
        <ul id={listId} className="flex flex-col gap-2 lg:flex-row">
          {items.map((item) => {
            const active =
              activeId !== undefined
                ? item.id === activeId
                : item.href === path;
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`block rounded-control px-4 py-4 font-display text-label transition-colors lg:py-2 ${focusRing} ${
                    active
                      ? "bg-ink text-accent"
                      : "text-ink-muted hover:text-accent-deep"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        {menuActions ? (
          <div
            onClick={() => setOpen(false)}
            className="flex flex-col items-start gap-2 border-t border-line pt-2 lg:hidden"
          >
            {menuActions}
          </div>
        ) : null}
      </div>
    </nav>
  );
}
