import Link from "next/link";
import { docGroups, docPages, type DocPage } from "@/lib/docs/content";
import { container, eyebrow, lead } from "@/lib/ui";
import { BlockList } from "./blocks";

const linkBase = "block rounded-md px-3 py-2 text-sm transition-colors";
const linkIdle =
  "text-slate-700 hover:bg-slate-100 hover:text-brand dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-accent";
const linkCurrent =
  "bg-brand/10 font-semibold text-brand dark:bg-accent/10 dark:text-accent";

function PageList({ currentSlug }: { currentSlug: string }) {
  return (
    <nav aria-label="Documentation pages">
      {docGroups.map((group) => (
        <div key={group} className="mb-5">
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {group}
          </p>
          <ul>
            {docPages
              .filter((page) => page.group === group)
              .map((page) => {
                const current = page.slug === currentSlug;
                return (
                  <li key={page.slug}>
                    <Link
                      href={`/docs/${page.slug}`}
                      aria-current={current ? "page" : undefined}
                      className={`${linkBase} ${current ? linkCurrent : linkIdle}`}
                    >
                      {page.title}
                    </Link>
                  </li>
                );
              })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function DocPageView({ page }: { page: DocPage }) {
  const index = docPages.findIndex((item) => item.slug === page.slug);
  const previous = index > 0 ? docPages[index - 1] : null;
  const next = index < docPages.length - 1 ? docPages[index + 1] : null;

  return (
    <div className={`${container} px-6 py-10 md:py-14`}>
      <div className="lg:grid grid-cols-1 lg:grid-cols-[15rem_minmax(0,1fr)_13rem] lg:gap-10">
        {/* Mobile: the page list collapses behind a disclosure. */}
        <details className="mb-8 rounded-lg border border-slate-200 bg-white p-4 lg:hidden dark:border-white/10 dark:bg-navy-900">
          <summary className="cursor-pointer font-semibold">
            All documentation pages
          </summary>
          <div className="mt-4">
            <PageList currentSlug={page.slug} />
          </div>
        </details>

        <aside className="hidden lg:block lg:sticky lg:top-24 lg:self-start">
          <PageList currentSlug={page.slug} />
        </aside>

        <article className="min-w-0">
          <p className={eyebrow}>{page.group}</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-balance md:text-4xl">
            {page.title}
          </h1>
          <p className={lead}>{page.summary}</p>

          {page.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
              className="scroll-mt-24 border-t border-slate-200 pt-10 mt-12 first:mt-10 dark:border-white/10"
            >
              <h2 id={`${section.id}-title`} className="text-2xl font-bold tracking-tight">
                {section.title}
              </h2>
              <BlockList blocks={section.blocks} storageKey={`oda-steps:${page.slug}`} />
            </section>
          ))}

          <nav
            aria-label="Previous and next pages"
            className="mt-14 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 dark:border-white/10"
          >
            {previous ? (
              <Link
                href={`/docs/${previous.slug}`}
                className="rounded-lg border border-slate-200 p-4 transition-colors hover:border-brand dark:border-white/10 dark:hover:border-accent"
              >
                <span className="text-xs text-slate-500 dark:text-slate-400">Previous</span>
                <span className="mt-1 block font-semibold">{previous.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={`/docs/${next.slug}`}
                className="rounded-lg border border-slate-200 p-4 text-right transition-colors hover:border-brand sm:col-start-2 dark:border-white/10 dark:hover:border-accent"
              >
                <span className="text-xs text-slate-500 dark:text-slate-400">Next</span>
                <span className="mt-1 block font-semibold">{next.title}</span>
              </Link>
            )}
          </nav>
        </article>

        <aside className="hidden lg:block lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            On this page
          </p>
          <ul className="space-y-2 text-sm">
            {page.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-slate-600 hover:text-brand dark:text-slate-400 dark:hover:text-accent"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
