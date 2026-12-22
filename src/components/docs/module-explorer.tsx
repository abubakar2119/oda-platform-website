"use client";

import { useState } from "react";

const modules = [
  {
    name: "oda_core",
    role: "Shared data model and provider contract",
    owns: [
      "Area, Indicator and Observation entities",
      "ObservationStorage::upsertMultiple(), the only bulk write method",
      "The DataProvider plugin type and its request and result objects",
      "The optional metadata capability and the entity ID mapper",
    ],
    doesNot: [
      "Name any provider or the importer (a test enforces this)",
      "Call any outside API",
    ],
    dependsOn: "Drupal core's Options module only",
  },
  {
    name: "oda_worldbank",
    role: "The World Bank provider",
    owns: [
      "URL builder, HTTP client, response validator and normalizer",
      "Metadata lookup for areas and indicators",
      "The oda:worldbank:preview console command",
    ],
    doesNot: [
      "Create or change any entity (a test enforces this)",
      "Retry requests (the importer owns retries)",
    ],
    dependsOn: "oda_core",
  },
  {
    name: "oda_import",
    role: "Import pipeline",
    owns: [
      "Metadata synchronization (create only)",
      "The import planner, with a dry-run mode",
      "The queue, its worker and the retry policy",
      "The ImportRun record of each import",
    ],
    doesNot: [
      "Know what any one provider's data looks like",
      "Run on a schedule yet: cron scheduling is not built",
    ],
    dependsOn: "oda_core only; it does not depend on oda_worldbank",
  },
] as const;

/** Select a module to see what it owns, what it refuses to do, and what it depends on. */
export function ModuleExplorer() {
  const [selected, setSelected] = useState(0);
  const mod = modules[selected];

  return (
    <div className="my-6 grid grid-cols-1 gap-5 lg:grid-cols-[16rem_1fr]">
      <div role="group" aria-label="Modules" className="flex flex-col gap-2">
        {modules.map((item, index) => {
          const isOn = index === selected;
          return (
            <button
              key={item.name}
              type="button"
              aria-pressed={isOn}
              onClick={() => setSelected(index)}
              className={`rounded-lg border px-4 py-3 text-left transition-colors ${
                isOn
                  ? "border-brand bg-brand/5 dark:border-accent dark:bg-accent/10"
                  : "border-slate-200 bg-white hover:border-brand dark:border-white/10 dark:bg-navy-800/50 dark:hover:border-accent"
              }`}
            >
              <span className="block font-mono text-sm font-semibold">{item.name}</span>
              <span className="mt-1 block text-xs text-slate-600 dark:text-slate-400">{item.role}</span>
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="rounded-xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-navy-800/50"
      >
        <h3 className="font-mono text-lg font-bold">{mod.name}</h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{mod.role}</p>
        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold">Owns</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-300">
              {mod.owns.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">Does not</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-300">
              {mod.doesNot.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-5 text-sm">
              <span className="font-semibold">Depends on: </span>
              {mod.dependsOn}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
