import Link from "next/link";
import { externalLinks, navItems, repositories, siteName } from "@/lib/site";
import { container } from "@/lib/ui";
import { CopyrightYear } from "./copyright-year";
import { ExternalLink } from "./external-link";
import { Logo } from "./logo";

const docsLinks = [
  { title: "Getting Started", href: "/docs" },
  { title: "Local Installation", href: "/docs/local-installation" },
  { title: "Architecture", href: "/docs/architecture" },
  { title: "Testing", href: "/docs/testing" },
  { title: "Troubleshooting", href: "/docs/troubleshooting" },
];

const linkClass =
  "text-slate-600 transition-colors hover:text-brand dark:text-slate-400 dark:hover:text-accent";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 px-6 py-14 dark:border-white/10 dark:bg-navy-900">
      <div className={`${container} grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]`}>
        <div>
          <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <Logo className="h-8 w-8" />
            <span>ODA Platform</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {siteName} is an open-source platform for exploring World Bank
            economic and development indicators, built with Drupal 12.
          </p>
        </div>

        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="text-sm font-semibold">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-docs">
          <h2 id="footer-docs" className="text-sm font-semibold">
            Developer docs
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {docsLinks.map((doc) => (
              <li key={doc.href}>
                <Link href={doc.href} className={linkClass}>
                  {doc.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-links">
          <h2 id="footer-links" className="text-sm font-semibold">
            Links
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {repositories.map((repo) => (
              <li key={repo.href}>
                <ExternalLink href={repo.href} className={`${linkClass} inline-flex items-center gap-1`}>
                  {repo.label}
                </ExternalLink>
              </li>
            ))}
            <li>
              <ExternalLink href={externalLinks.githubProfile} className={`${linkClass} inline-flex items-center gap-1`}>
                GitHub profile
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={externalLinks.drupalProfile} className={`${linkClass} inline-flex items-center gap-1`}>
                Drupal.org profile
              </ExternalLink>
            </li>
          </ul>
        </nav>
      </div>

      <div
        className={`${container} mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row sm:justify-between dark:border-white/10 dark:text-slate-400`}
      >
        <p>
          © <CopyrightYear /> {siteName}. Source code licence is not yet
          confirmed.
        </p>
        <p>World Bank data: CC BY 4.0, attribution required.</p>
      </div>
    </footer>
  );
}
