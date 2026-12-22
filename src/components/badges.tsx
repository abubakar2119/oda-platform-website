export type Status = "built" | "proof" | "in-progress" | "planned";

export const statusLabels: Record<Status, string> = {
  built: "Built",
  proof: "Proof of concept",
  "in-progress": "In progress",
  planned: "Planned",
};

const statusStyles: Record<Status, string> = {
  built:
    "bg-emerald-50 text-emerald-800 ring-emerald-600/25 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/30",
  proof:
    "bg-blue-50 text-blue-800 ring-blue-600/25 dark:bg-blue-400/10 dark:text-blue-300 dark:ring-blue-400/30",
  "in-progress":
    "bg-amber-50 text-amber-900 ring-amber-600/25 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/30",
  planned:
    "bg-slate-100 text-slate-700 ring-slate-500/25 dark:bg-white/5 dark:text-slate-300 dark:ring-white/15",
};

/** Status is always shown as text, never by colour alone. */
export function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-300">
      {children}
    </span>
  );
}
