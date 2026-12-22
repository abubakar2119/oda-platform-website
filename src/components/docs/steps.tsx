"use client";

import { useSyncExternalStore } from "react";
import type { Step } from "@/lib/docs/content";
import { CodeBlock } from "./code-block";

const EVENT = "oda-progress";

/** Ticked steps are kept per page in this browser, so a long setup can be resumed. */
function useDoneSteps(key: string) {
  const raw = useSyncExternalStore(
    (notify) => {
      window.addEventListener("storage", notify);
      window.addEventListener(EVENT, notify);
      return () => {
        window.removeEventListener("storage", notify);
        window.removeEventListener(EVENT, notify);
      };
    },
    () => localStorage.getItem(key) ?? "[]",
    () => "[]",
  );
  const done = (() => {
    try {
      return JSON.parse(raw) as string[];
    } catch {
      return [];
    }
  })();

  function toggle(id: string) {
    const next = done.includes(id)
      ? done.filter((item) => item !== id)
      : [...done, id];
    localStorage.setItem(key, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  }

  return { done, toggle };
}

export function StepList({ steps, storageKey }: { steps: Step[]; storageKey: string }) {
  const { done, toggle } = useDoneSteps(storageKey);
  const finished = steps.filter((step) => done.includes(step.title)).length;

  return (
    <div>
      <p className="mb-6 text-sm text-slate-600 dark:text-slate-400" aria-live="polite">
        Progress: {finished} of {steps.length} steps ticked. Ticks are saved in this browser only.
      </p>
      <ol className="space-y-8">
        {steps.map((step, index) => {
          const checked = done.includes(step.title);
          return (
            <li key={step.title} className="grid grid-cols-1 gap-3 md:grid-cols-[2.5rem_1fr]">
              <div className="flex items-start gap-3 md:block">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/10 font-mono text-sm font-semibold text-brand dark:bg-accent/10 dark:text-accent">
                  {index + 1}
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-lg font-bold">{step.title}</h3>
                  <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(step.title)}
                      className="h-4 w-4 accent-brand"
                    />
                    Done
                  </label>
                </div>
                {step.command && (
                  <CodeBlock code={step.command} label={step.title} />
                )}
                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <span className="font-semibold">What it does: </span>
                  {step.explain}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <span className="font-semibold">Expected result: </span>
                  {step.expect}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
