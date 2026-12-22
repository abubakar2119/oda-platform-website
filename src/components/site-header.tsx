"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, primaryRepository, repositories } from "@/lib/site";
import { container } from "@/lib/ui";
import { ExternalLink } from "./external-link";
import { Icon } from "./icon";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const sectionIds = navItems.flatMap((item) => (item.id ? [item.id] : []));

/** Id of the home-page section in view, or null at the top of the page. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function linkClass(isActive: boolean) {
  return `font-medium transition-colors hover:text-brand dark:hover:text-accent ${
    isActive
      ? "text-brand dark:text-accent"
      : "text-slate-700 dark:text-slate-300"
  }`;
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const pathname = usePathname();

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  /** Anchors are current on the home page only; routes match by path prefix. */
  function isCurrent(item: (typeof navItems)[number]) {
    if (item.id) return pathname === "/" && active === item.id;
    if (item.href === "/") return pathname === "/" && active === null;
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white dark:border-white/10 dark:bg-navy-950">
      <div className={`${container} flex h-16 items-center justify-between gap-4 px-6`}>
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md font-semibold tracking-tight"
        >
          <Logo className="h-8 w-8" />
          <span>
            ODA{" "}
            <span className="font-normal text-slate-500 dark:text-slate-400">
              Platform
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => {
              const current = isCurrent(item);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`inline-flex h-10 items-center rounded-md px-3 text-sm ${linkClass(current)}`}
                    aria-current={current ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 lg:flex">
            {repositories.map((repo, index) => (
              <ExternalLink
                key={repo.href}
                href={repo.href}
                className={
                  index === 0
                    ? "inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                    : "inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:border-brand hover:text-brand dark:border-white/20 dark:text-slate-100 dark:hover:border-accent dark:hover:text-accent"
                }
              >
                {repo.label}
              </ExternalLink>
            ))}
          </div>
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-slate-700 transition-colors hover:border-brand hover:text-brand lg:hidden dark:border-white/20 dark:text-slate-200 dark:hover:border-accent dark:hover:text-accent"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`${menuOpen ? "block" : "hidden"} border-t border-slate-200 bg-white px-6 py-4 lg:hidden dark:border-white/10 dark:bg-navy-950`}
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {navItems.map((item) => {
              const current = isCurrent(item);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-12 items-center text-base ${linkClass(current)}`}
                    aria-current={current ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <ExternalLink
          href={primaryRepository.href}
          className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand px-4 py-3 text-sm font-semibold text-white"
        >
          {primaryRepository.label}
        </ExternalLink>
      </div>
    </header>
  );
}
