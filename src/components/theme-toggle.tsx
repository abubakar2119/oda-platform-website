"use client";

import { Icon } from "./icon";

const STORAGE_KEY = "oda-theme";

/**
 * Switches between light and dark. The active theme is read from the
 * `dark` class on <html>, which an inline script sets before first paint
 * (see layout.tsx), so the icon swap is done with CSS and needs no state.
 */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const willBeDark = !root.classList.contains("dark");
    root.classList.toggle("dark", willBeDark);
    try {
      localStorage.setItem(STORAGE_KEY, willBeDark ? "dark" : "light");
    } catch {
      // Storage can be blocked; the change still applies for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title="Toggle light and dark theme"
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-slate-700 transition-colors hover:border-brand hover:text-brand dark:border-white/20 dark:text-slate-200 dark:hover:border-accent dark:hover:text-accent"
    >
      <Icon name="moon" className="h-5 w-5 dark:hidden" />
      <Icon name="sun" className="hidden h-5 w-5 dark:block" />
    </button>
  );
}
