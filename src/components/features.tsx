import { card, container, eyebrow, h2, lead, section } from "@/lib/ui";
import { Icon, type IconName } from "./icon";
import { StatusBadge, type Status } from "./badges";

type Feature = {
  title: string;
  description: string;
  icon: IconName;
  status: Status;
};

/** Each status reflects docs/implementation-roadmap.md in the backend repository. */
const features: Feature[] = [
  {
    title: "Global Economic Data",
    description:
      "Countries, regions and indicators are modelled as entities. Scheduled bulk imports are still in progress.",
    icon: "globe",
    status: "in-progress",
  },
  {
    title: "GDP Analysis",
    description:
      "GDP indicator data is shown in a chart proof of concept, with one line per country.",
    icon: "line-chart",
    status: "proof",
  },
  {
    title: "Population Analysis",
    description:
      "Population data is shown in a chart proof of concept, with one line per country.",
    icon: "users",
    status: "proof",
  },
  {
    title: "World Bank API Integration",
    description:
      "Request builder, HTTP client, response validation and normalization. A console command previews the data without saving it.",
    icon: "plug",
    status: "built",
  },
  {
    title: "Data Import Management",
    description:
      "Import plans, a background queue with bounded retries, and a record of each run. Nothing starts an import on a schedule yet.",
    icon: "import",
    status: "in-progress",
  },
  {
    title: "Structured Data Storage",
    description:
      "Area, Indicator and Observation entities. Importing the same data twice does not create duplicate rows.",
    icon: "database",
    status: "built",
  },
  {
    title: "Drupal Views Integration",
    description:
      "Views can read the stored observations. A table view is part of the proof of concept.",
    icon: "table",
    status: "proof",
  },
  {
    title: "Interactive Charts",
    description:
      "Charts are drawn with the Charts module. An interactive explorer is planned for a later milestone.",
    icon: "bar-chart",
    status: "proof",
  },
  {
    title: "Local Data Copy",
    description:
      "The table and chart pages read the platform’s own copy of the data, not the World Bank API. The GDP dashboard is the exception.",
    icon: "copy",
    status: "proof",
  },
  {
    title: "Modular Architecture",
    description:
      "The data model does not depend on any one provider. Data sources are plugins, so new providers can be added as separate modules.",
    icon: "layers",
    status: "built",
  },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-heading" className={section}>
      <div className={container}>
        <p className={eyebrow}>Platform features</p>
        <h2 id="features-heading" className={h2}>
          What the platform does today
        </h2>
        <p className={lead}>
          Each feature shows its real status. Built means it exists and is
          tested in the backend repository. Proof of concept means it works in
          a demonstration but is not a public feature yet.
        </p>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <li key={feature.title} className={`${card} flex flex-col`}>
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand dark:bg-accent/10 dark:text-accent">
                  <Icon name={feature.icon} className="h-6 w-6" />
                </span>
                <StatusBadge status={feature.status} />
              </div>
              <h3 className="mt-5 text-lg font-bold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {feature.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
