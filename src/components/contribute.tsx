import { repositories } from "@/lib/site";
import { container } from "@/lib/ui";
import { ExternalLink } from "./external-link";

export function Contribute() {
  return (
    <section
      aria-labelledby="contribute-heading"
      className="px-6 pb-20 md:pb-28"
    >
      <div className={`${container} rounded-2xl bg-navy-900 px-8 py-14 text-center text-white md:px-16 dark:border dark:border-white/10`}>
        <h2
          id="contribute-heading"
          className="text-3xl font-bold tracking-tight text-balance md:text-4xl"
        >
          Built in the Open. Improved Together.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-slate-300">
          Explore the source code, review the architecture, follow development
          progress and contribute to the project.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          {repositories.map((repo, index) => (
            <ExternalLink
              key={repo.href}
              href={repo.href}
              className={
                index === 0
                  ? "inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-100"
                  : "inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
              }
            >
              View {repo.label}
            </ExternalLink>
          ))}
          <a
            href="#documentation"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
          >
            Read Documentation
          </a>
          <a
            href="#platform"
            className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-slate-200 underline-offset-4 hover:text-white hover:underline"
          >
            Explore the Platform
          </a>
        </div>
      </div>
    </section>
  );
}
