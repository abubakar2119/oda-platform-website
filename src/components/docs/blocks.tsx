import type { Block } from "@/lib/docs/content";
import { StatusBadge, type Status } from "../badges";
import { CodeBlock } from "./code-block";
import { ModuleExplorer } from "./module-explorer";
import { Screenshot } from "../screenshot";
import { StepList } from "./steps";
import { ArchitectureDiagram, DataFlowDiagram, ImportWorkflowDiagram } from "./diagrams";

/** Renders `inline code` spans; everything else is plain text. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/`([^`]+)`/);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <code
            key={index}
            className="break-words rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] [overflow-wrap:anywhere] text-slate-900 dark:bg-white/10 dark:text-slate-100"
          >
            {part}
          </code>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

const noteStyles = {
  info: "border-slate-300 bg-slate-50 dark:border-white/15 dark:bg-white/5",
  warning: "border-amber-500 bg-amber-50 dark:border-amber-400 dark:bg-amber-400/10",
  status: "border-blue-500 bg-blue-50 dark:border-accent dark:bg-accent/10",
} as const;

const noteLabels = {
  info: "Note",
  warning: "Warning",
  status: "Status",
} as const;

const statusFromNote: Record<"info" | "warning" | "status", Status | null> = {
  info: null,
  warning: null,
  status: "in-progress",
};

export function BlockList({ blocks, storageKey }: { blocks: Block[]; storageKey: string }) {
  return (
    <>
      {blocks.map((block, index) => (
        <BlockView key={index} block={block} storageKey={storageKey} />
      ))}
    </>
  );
}

function BlockView({ block, storageKey }: { block: Block; storageKey: string }) {
  switch (block.type) {
    case "p":
      return (
        <p className="my-4 leading-relaxed text-slate-700 dark:text-slate-300">
          <Inline text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul className="my-4 list-disc space-y-2 pl-6 leading-relaxed text-slate-700 dark:text-slate-300">
          {block.items.map((item) => (
            <li key={item}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <div className="my-6">
          {block.steps.length > 0 && (
            <StepList steps={block.steps} storageKey={storageKey} />
          )}
        </div>
      );
    case "code":
      return <CodeBlock code={block.code} label={block.label} />;
    case "table":
      return (
        <div
          tabIndex={0}
          role="region"
          aria-label={`Table: ${block.head.join(", ")}`}
          className="my-5 overflow-x-auto rounded-lg border border-slate-200 dark:border-white/10"
        >
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 dark:bg-white/5 dark:text-slate-400">
              <tr>
                {block.head.map((head) => (
                  <th key={head} scope="col" className="px-4 py-3 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-white/10">
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) =>
                    cellIndex === 0 ? (
                      <th key={cellIndex} scope="row" className="px-4 py-3 align-top font-medium">
                        <Inline text={cell} />
                      </th>
                    ) : (
                      <td key={cellIndex} className="px-4 py-3 align-top text-slate-700 dark:text-slate-300">
                        <Inline text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "note": {
      const status = statusFromNote[block.tone];
      return (
        <aside
          aria-label={noteLabels[block.tone]}
          className={`my-5 rounded-lg border-l-4 p-4 text-sm leading-relaxed text-slate-800 dark:text-slate-200 ${noteStyles[block.tone]}`}
        >
          <p className="mb-1 flex items-center gap-2 font-semibold">
            {noteLabels[block.tone]}
            {status && <StatusBadge status={status} />}
          </p>
          <Inline text={block.text} />
        </aside>
      );
    }
    case "details":
      return (
        <details className="group my-3 rounded-lg border border-slate-200 bg-white open:shadow-sm dark:border-white/10 dark:bg-navy-800/50">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-4 py-3 font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
            <span>{block.summary}</span>
            <span aria-hidden="true" className="text-brand transition-transform group-open:rotate-45 dark:text-accent">
              +
            </span>
          </summary>
          <div className="border-t border-slate-200 px-4 py-3 dark:border-white/10">
            <BlockList blocks={block.blocks} storageKey={storageKey} />
          </div>
        </details>
      );
    case "image":
      return (
        <div className="my-6">
          <Screenshot src={block.src} width={block.width} height={block.height} alt={block.alt} caption={block.caption} sizes="(min-width: 1024px) 720px, 100vw" />
        </div>
      );
    case "diagram":
      switch (block.name) {
        case "architecture":
          return <ArchitectureDiagram />;
        case "modules":
          return <ModuleExplorer />;
        case "import-workflow":
          return <ImportWorkflowDiagram />;
        case "data-flow":
          return <DataFlowDiagram />;
      }
  }
}
