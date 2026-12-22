"use client";

import { useState } from "react";

/** A terminal or code block with a copy button. The copy result is announced. */
export function CodeBlock({ code, label }: { code: string; label?: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    window.setTimeout(() => setStatus("idle"), 2000);
  }

  return (
    <figure className="my-4 overflow-hidden rounded-lg border border-slate-200 bg-slate-950 text-slate-100 dark:border-white/10">
      <figcaption className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2 text-xs text-slate-400">
        <span>{label ?? "Terminal"}</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center rounded-md border border-white/20 px-2.5 py-1 font-medium text-slate-200 transition-colors hover:border-accent hover:text-accent"
        >
          {status === "copied"
            ? "Copied"
            : status === "failed"
              ? "Copy failed"
              : "Copy"}
          <span className="sr-only"> command</span>
        </button>
      </figcaption>
      <pre tabIndex={0} aria-label={label ?? "Command"} className="overflow-x-auto p-4 font-mono text-sm leading-relaxed">
        <code>{code}</code>
      </pre>
    </figure>
  );
}
