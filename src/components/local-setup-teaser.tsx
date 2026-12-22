import Link from "next/link";
import { card, container, eyebrow, h2, lead, section } from "@/lib/ui";
import { CodeBlock } from "./docs/code-block";

export function LocalSetupTeaser() {
  return (
    <section aria-labelledby="setup-heading" className={section}>
      <div className={`${container} grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.2fr]`}>
        <div>
          <p className={eyebrow}>Developers</p>
          <h2 id="setup-heading" className={h2}>
            Run the project on your machine
          </h2>
          <p className={lead}>
            Everything runs in DDEV containers. You need Git, Docker and DDEV, then three commands to start the site, install the dependencies and install Drupal.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/docs/local-installation"
              className="inline-flex items-center justify-center rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Local installation guide
            </Link>
            <Link
              href="/docs/system-requirements"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:border-brand hover:text-brand dark:border-white/20 dark:text-slate-100 dark:hover:border-accent dark:hover:text-accent"
            >
              System requirements
            </Link>
          </div>
        </div>
        <div className={card}>
          <p className="mb-2 text-sm font-semibold">The first commands</p>
          <CodeBlock
            label="Terminal, from the project folder"
            code={"ddev start\nddev composer install\nddev exec php scripts/install-site.php --existing-config"}
          />
          <p className="text-sm text-slate-600 dark:text-slate-400">
            The full guide explains each step, the expected output and how to check the result.
          </p>
        </div>
      </div>
    </section>
  );
}
