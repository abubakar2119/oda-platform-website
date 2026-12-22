import { documentation, externalLinks, repoFileUrl } from "@/lib/site";
import { buttonSecondary, card, container, eyebrow, h2, lead, sectionAlt } from "@/lib/ui";
import { ExternalLink } from "./external-link";

export function Documentation() {
  return (
    <section
      id="documentation"
      aria-labelledby="documentation-heading"
      className={sectionAlt}
    >
      <div className={container}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={eyebrow}>Documentation</p>
            <h2 id="documentation-heading" className={h2}>
              Technical documentation
            </h2>
            <p className={lead}>
              Architecture, data model, setup and decisions are kept with the
              Drupal backend. Each link points to a file that exists in that
              repository.
            </p>
          </div>
          <ExternalLink
            href={`${externalLinks.githubRepository}/tree/${externalLinks.githubRepositoryBranch}/docs`}
            className={`${buttonSecondary} shrink-0`}
          >
            All documentation
          </ExternalLink>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {documentation.map((doc) => (
            <li key={doc.title}>
              <ExternalLink
                href={repoFileUrl(doc.path)}
                className={`${card} group flex h-full flex-col transition-colors hover:border-brand dark:hover:border-accent`}
              >
                <span className="font-bold group-hover:text-brand dark:group-hover:text-accent">
                  {doc.title}
                </span>
                <span className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {doc.description}
                </span>
              </ExternalLink>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm text-slate-600 dark:text-slate-400">
          Data attribution and licence notes are in the{" "}
          <ExternalLink
            href={repoFileUrl("README.md") + "#data-and-licensing"}
            className="font-medium text-brand underline-offset-4 hover:underline dark:text-accent"
          >
            backend README
          </ExternalLink>
          .
        </p>
      </div>
    </section>
  );
}
