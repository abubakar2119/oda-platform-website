import { externalLinks, repoFileUrl } from "@/lib/site";
import { container, eyebrow, h2, lead, sectionAlt } from "@/lib/ui";
import { ExternalLink } from "./external-link";
import { StatusBadge } from "./badges";

const indicators = [
  {
    name: "GDP (current US$)",
    code: "NY.GDP.MKTP.CD",
    status: "proof" as const,
  },
  {
    name: "Population, total",
    code: "SP.POP.TOTL",
    status: "proof" as const,
  },
];

export function DataOverview() {
  return (
    <section id="platform" aria-labelledby="platform-heading" className={sectionAlt}>
      <div className={container}>
        <p className={eyebrow}>Data overview</p>
        <h2 id="platform-heading" className={h2}>
          Indicators, provider and attribution
        </h2>
        <p className={lead}>
          The platform stores each World Bank value as one row: indicator,
          country, year and value. The table and chart pages read this stored
          copy and do not call the World Bank API. The GDP dashboard is the
          exception: it calls the API when its cache misses.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div
              tabIndex={0}
              role="region"
              aria-labelledby="indicator-table-caption"
              className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-navy-800/50"
            >
              <table className="w-full min-w-[30rem] text-left text-sm">
                <caption
                  id="indicator-table-caption"
                  className="border-b border-slate-200 px-5 py-4 text-left font-semibold dark:border-white/10"
                >
                  Indicators used in the proof of concept and provider documentation
                </caption>
                <thead className="text-slate-500 dark:text-slate-400">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-medium">
                      Indicator
                    </th>
                    <th scope="col" className="px-5 py-3 font-medium">
                      World Bank code
                    </th>
                    <th scope="col" className="px-5 py-3 font-medium">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                  {indicators.map((indicator) => (
                    <tr key={indicator.code}>
                      <th scope="row" className="px-5 py-4 font-medium">
                        {indicator.name}
                      </th>
                      <td className="px-5 py-4 font-mono text-brand dark:text-accent">
                        {indicator.code}
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={indicator.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Country and indicator identifiers come from the World Bank API.
              Both indicators appear in the chart proof of concept.
            </p>
          </div>

          <aside
            aria-labelledby="attribution-heading"
            className="rounded-xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-navy-800/50"
          >
            <h3 id="attribution-heading" className="text-lg font-bold">
              Source and licence
            </h3>
            <dl className="mt-5 space-y-5 text-sm">
              <div>
                <dt className="font-semibold">Provider</dt>
                <dd className="mt-1 text-slate-600 dark:text-slate-400">
                  World Bank Indicators API
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Licence</dt>
                <dd className="mt-1 text-slate-600 dark:text-slate-400">
                  World Bank data is published under{" "}
                  <ExternalLink
                    href={externalLinks.worldBankLicence}
                    className="inline-flex items-center gap-1 font-medium text-brand underline-offset-4 hover:underline dark:text-accent"
                  >
                    CC BY 4.0
                  </ExternalLink>
                  , which requires attribution.
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Coverage</dt>
                <dd className="mt-1 text-slate-600 dark:text-slate-400">
                  Not measured on this site yet. The development site holds a
                  small saved sample.
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Update schedule</dt>
                <dd className="mt-1 text-slate-600 dark:text-slate-400">
                  None yet. Scheduled imports are not built.
                </dd>
              </div>
            </dl>
            <ExternalLink
              href={repoFileUrl("README.md") + "#data-and-licensing"}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline dark:text-accent"
            >
              Data and licensing notes
            </ExternalLink>
          </aside>
        </div>
      </div>
    </section>
  );
}
