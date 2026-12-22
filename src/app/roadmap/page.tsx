import type { Metadata } from "next";
import Link from "next/link";
import { StatusBadge, type Status } from "@/components/badges";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { container, eyebrow, h2, lead, section } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Roadmap | Open Data Analysis Platform",
  description:
    "Milestones of the Open Data Analysis Platform, with what is done, what is in progress and what is planned.",
  alternates: { canonical: "/roadmap" },
};

/** Taken from docs/implementation-roadmap.md in the backend repository. */
const milestones: { id: string; title: string; status: Status; detail: string }[] = [
  {
    id: "M0",
    title: "Foundation",
    status: "built",
    detail: "DDEV project on Drupal 12.0.1 and PHP 8.5, Composer dependencies, Drush 15, install script, configuration export.",
  },
  {
    id: "M1",
    title: "Data model and Views + Charts proof of concept",
    status: "built",
    detail: "Area, Indicator and Observation entities, bulk upsert, Views integration, table and chart proof of concept, the blog content type.",
  },
  {
    id: "M2",
    title: "World Bank provider",
    status: "built",
    detail: "The DataProvider plugin type, URL builder, HTTP client, validator, normalizer, the worldbank plugin and the preview command.",
  },
  {
    id: "M3",
    title: "Import pipeline",
    status: "in-progress",
    detail: "Built: plugin type move, lookup and ID mapping, metadata synchronization, planner, queue worker, retries and run records. Next: cron scheduling, Dataset configuration, a status page and console commands.",
  },
  {
    id: "M4",
    title: "Tables and charts: the public MVP surface",
    status: "planned",
    detail: "Public tables and charts for visitors.",
  },
  {
    id: "M5",
    title: "Interactive explorer",
    status: "planned",
    detail: "Only if M4 shows that Views is not enough.",
  },
  {
    id: "M6",
    title: "Reports and articles",
    status: "planned",
    detail: "Reports, and the technical blog.",
  },
  {
    id: "M7",
    title: "Hardening and release",
    status: "planned",
    detail: "Hardening and a first release.",
  },
];

export default function RoadmapPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section aria-labelledby="roadmap-heading" className="px-6 pb-10 pt-14 md:pt-20">
          <div className={container}>
            <p className={eyebrow}>Roadmap</p>
            <h1 id="roadmap-heading" className="mt-3 text-4xl font-bold tracking-tight text-balance md:text-5xl">
              Where the project stands
            </h1>
            <p className={lead}>
              Each milestone ends with something you can run. M0 to M2 are done, M3 is in progress, and the rest are plans that can change as the work teaches us more.
            </p>
          </div>
        </section>

        <section aria-labelledby="milestones-heading" className={section}>
          <div className={container}>
            <h2 id="milestones-heading" className={h2}>
              Milestones
            </h2>
            <ol className="mt-10 space-y-4">
              {milestones.map((milestone) => (
                <li
                  key={milestone.id}
                  className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-6 md:grid-cols-[5rem_1fr_auto] md:items-start dark:border-white/10 dark:bg-navy-800/50"
                >
                  <p className="font-mono text-lg font-bold text-brand dark:text-accent">{milestone.id}</p>
                  <div>
                    <h3 className="font-bold">{milestone.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{milestone.detail}</p>
                  </div>
                  <StatusBadge status={milestone.status} />
                </li>
              ))}
            </ol>
            <p className="mt-10 text-sm text-slate-600 dark:text-slate-400">
              Known open decisions and the reasons behind them are in the backend&apos;s Architecture Decision Records. See the{" "}
              <Link href="/docs/architecture" className="font-medium text-brand underline-offset-4 hover:underline dark:text-accent">
                architecture overview
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
