import { StatusBadge, type Status } from "../badges";

type Node = { title: string; sub: string; status: Status | "external" };

/** Connected boxes that wrap on small screens. Arrows are decorative. */
function Flow({ nodes, label }: { nodes: Node[]; label: string }) {
  return (
    <figure className="my-6">
      <ol
        aria-label={label}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2"
      >
        {nodes.map((node, index) => (
          <li
            key={node.title}
            className="relative rounded-lg border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-navy-800/50"
          >
            <p className="font-semibold">{node.title}</p>
            <p className="mt-1 break-all font-mono text-xs text-brand dark:text-accent">
              {node.sub}
            </p>
            <div className="mt-3">
              {node.status === "external" ? (
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  External source
                </span>
              ) : (
                <StatusBadge status={node.status} />
              )}
            </div>
            {index < nodes.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-lg leading-none text-slate-400 sm:hidden"
              >
                ↓
              </span>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function DataFlowDiagram() {
  return (
    <Flow
      label="Data flow from the World Bank to visitors"
      nodes={[
        { title: "World Bank API", sub: "api.worldbank.org", status: "external" },
        { title: "Provider integration", sub: "oda_worldbank", status: "built" },
        { title: "Import management", sub: "oda_import", status: "in-progress" },
        { title: "Stored data", sub: "oda_core", status: "built" },
        { title: "Views and Charts", sub: "/oda/poc/*", status: "proof" },
        { title: "Table and chart pages", sub: "read the stored copy", status: "proof" },
        { title: "GDP dashboard", sub: "calls the API on a cache miss", status: "proof" },
      ]}
    />
  );
}

export function ImportWorkflowDiagram() {
  return (
    <Flow
      label="Import stages"
      nodes={[
        { title: "1. Plan", sub: "ImportPlanner::plan()", status: "built" },
        { title: "2. Queue", sub: "ImportQueue::enqueue()", status: "built" },
        { title: "3. Import", sub: "ObservationImportWorker", status: "built" },
        { title: "4. Record", sub: "ImportRun entity", status: "built" },
        { title: "5. Schedule", sub: "cron, not built", status: "planned" },
      ]}
    />
  );
}

/** Three layers, top to bottom: outside, providers and importer, core, presentation. */
export function ArchitectureDiagram() {
  const layers: { title: string; items: { name: string; note: string; status: Status | "external" }[] }[] = [
    {
      title: "Outside",
      items: [{ name: "World Bank Indicators API", note: "read only by the importer", status: "external" }],
    },
    {
      title: "Providers and import",
      items: [
        { name: "oda_worldbank", note: "URL builder, client, validator, normalizer", status: "built" },
        { name: "oda_import", note: "planner, queue, retries, run records", status: "in-progress" },
      ],
    },
    {
      title: "Shared core",
      items: [
        { name: "oda_core", note: "Area, Indicator, Observation, provider contract", status: "built" },
      ],
    },
    {
      title: "Presentation",
      items: [
        { name: "Views and Charts", note: "proof-of-concept tables and charts", status: "proof" },
        { name: "Technical articles", note: "the /blog content type", status: "built" },
      ],
    },
  ];

  return (
    <figure className="my-6 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-navy-900">
      <figcaption className="mb-4 text-sm text-slate-600 dark:text-slate-400">
        Layers, top to bottom. A layer only depends on the layers below it.
      </figcaption>
      <div className="space-y-3">
        {layers.map((layer) => (
          <div key={layer.title}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {layer.title}
            </p>
            <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {layer.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-navy-800/50"
                >
                  <div>
                    <p className="font-mono text-sm font-semibold">{item.name}</p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{item.note}</p>
                  </div>
                  {item.status === "external" ? (
                    <span className="shrink-0 text-xs font-semibold text-slate-600 dark:text-slate-400">External</span>
                  ) : (
                    <StatusBadge status={item.status} />
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </figure>
  );
}
