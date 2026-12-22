import { card, container, eyebrow, h2, lead, section } from "@/lib/ui";
import { StatusBadge, type Status } from "./badges";

type Step = {
  title: string;
  module: string;
  description: string;
  status: Status;
};

/** The flow in docs/architecture.md. Each step names the module that implements it. */
const steps: Step[] = [
  {
    title: "World Bank API",
    module: "External source",
    description:
      "Public indicator data. The importer calls it, and so does the GDP dashboard when its cache misses.",
    status: "built",
  },
  {
    title: "Data Provider Integration",
    module: "oda_worldbank",
    description:
      "Builds requests, validates responses and turns them into plain rows.",
    status: "built",
  },
  {
    title: "Import Management",
    module: "oda_import",
    description:
      "Plans imports, runs them from a queue with retries and records each run. Scheduling is not built yet.",
    status: "in-progress",
  },
  {
    title: "Structured Data Storage",
    module: "oda_core",
    description:
      "Stores each value as one row: indicator, country, year and value. Repeated imports do not duplicate rows.",
    status: "built",
  },
  {
    title: "Drupal Views and Charts",
    module: "Views, Charts",
    description:
      "Views builds tables from the stored rows and the Charts module draws them. Proof of concept only.",
    status: "proof",
  },
  {
    title: "Data Exploration",
    module: "Public pages",
    description:
      "Public tables and charts are planned for the next public milestone. An interactive explorer comes after that.",
    status: "planned",
  },
];

export function HowItWorks() {
  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className={section}
    >
      <div className={container}>
        <p className={eyebrow}>Architecture</p>
        <h2 id="architecture-heading" className={h2}>
          How the data flows
        </h2>
        <p className={lead}>
          Data moves in one direction, from the World Bank to the database and
          then to the pages. The importer makes most outside requests. The GDP
          dashboard also calls the API when its cache misses.
        </p>

        <ol className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className={card}>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-sm font-semibold text-slate-500 dark:text-slate-400">
                  Step {index + 1}
                </span>
                <StatusBadge status={step.status} />
              </div>
              <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
              <p className="mt-1 font-mono text-xs text-brand dark:text-accent">
                {step.module}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-8 rounded-lg border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-600 dark:border-white/10 dark:bg-navy-800/50 dark:text-slate-400">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Module boundaries:
          </span>{" "}
          <code className="font-mono">oda_core</code> knows nothing about any
          provider. <code className="font-mono">oda_worldbank</code> and{" "}
          <code className="font-mono">oda_import</code> do not depend on each
          other; they meet through the provider plugin contract in{" "}
          <code className="font-mono">oda_core</code>.
        </p>
      </div>
    </section>
  );
}
