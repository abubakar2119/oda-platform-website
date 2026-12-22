import { primaryRepository } from "@/lib/site";
import { buttonPrimary, buttonSecondary, container } from "@/lib/ui";
import { ExternalLink } from "./external-link";
import { Tag } from "./badges";

const previewBars = [35, 55, 42, 72, 60, 88, 68, 96, 78, 100];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="px-6 pb-20 pt-14 md:pb-28 md:pt-24"
    >
      <div
        className={`${container} grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_1fr]`}
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand dark:text-accent">
            Open Data Analysis Platform
          </p>
          <h1
            id="hero-heading"
            className="mt-4 text-4xl font-bold leading-tight tracking-tight text-balance md:text-5xl lg:text-6xl"
          >
            Explore Global Data. Discover Meaningful Insights.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            An open-source data analysis platform powered by Drupal 12 and
            World Bank data, designed to make global economic and development
            indicators easier to explore, compare, and understand.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Tag>Open-source project</Tag>
            <Tag>Drupal 12</Tag>
            <Tag>World Bank API</Tag>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#platform" className={buttonPrimary}>
              Explore the Platform
            </a>
            <ExternalLink href={primaryRepository.href} className={buttonSecondary}>
              View Source Code
            </ExternalLink>
          </div>

          <p className="mt-8 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              Development status:
            </span>{" "}
            the World Bank provider and the data storage are built. Scheduled
            imports are not built yet, so the development site holds sample
            data only.
          </p>
        </div>

        <figure
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-navy-900 dark:shadow-none"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Indicator preview
              </p>
              <p className="mt-1 font-semibold">Global economic indicators</p>
            </div>
            <span className="shrink-0 rounded-md bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-900 ring-1 ring-inset ring-amber-600/25 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/30">
              Illustrative sample
            </span>
          </div>

          <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              ["GDP", "NY.GDP.MKTP.CD"],
              ["Population", "SP.POP.TOTL"],
              ["Provider", "World Bank"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-lg border border-slate-200 p-3 dark:border-white/10"
              >
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  {label}
                </dt>
                <dd className="mt-1 break-words font-mono text-sm font-semibold text-brand dark:text-accent">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div
            className="mt-5 rounded-lg border border-slate-200 p-4 dark:border-white/10"
            aria-hidden="true"
          >
            <div className="flex h-40 items-end gap-2.5">
              {previewBars.map((height, index) => (
                <div
                  key={index}
                  className="flex-1 rounded-t bg-brand/80 dark:bg-accent/70"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>
          <figcaption className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Bars show layout only. They use made-up values, not World Bank data.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
