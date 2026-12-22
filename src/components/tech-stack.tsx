import { card, container, eyebrow, h2, lead, section } from "@/lib/ui";

/** Names are text, not vendor logos. Each role is taken from the backend docs. */
const technologies = [
  {
    name: "Drupal 12",
    role: "Content and application framework. The platform's data model, Views and admin UI are built on it.",
  },
  {
    name: "PHP 8.5",
    role: "Language of all custom modules, tested with PHPUnit and checked with PHPCS and PHPStan.",
  },
  {
    name: "Symfony",
    role: "Symfony Console components, used for the platform's console commands.",
  },
  {
    name: "MariaDB",
    role: "Database that stores areas, indicators, observations and import records.",
  },
  {
    name: "World Bank API",
    role: "Public indicator source, read only by the background importer.",
  },
  {
    name: "Drupal Views",
    role: "Builds the table and chart listings from the stored observations.",
  },
  {
    name: "Charts module",
    role: "Draws the charts from Views results, using Chart.js.",
  },
  {
    name: "DDEV",
    role: "Containerised local development environment, with project commands.",
  },
  {
    name: "Git",
    role: "Version control for the backend and this website.",
  },
];

export function TechStack() {
  return (
    <section
      id="technology"
      aria-labelledby="technology-heading"
      className={section}
    >
      <div className={container}>
        <p className={eyebrow}>Technology stack</p>
        <h2 id="technology-heading" className={h2}>
          Built with
        </h2>
        <p className={lead}>
          The tools below are the ones the backend uses today.
        </p>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech) => (
            <li key={tech.name} className={card}>
              <h3 className="font-bold">{tech.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {tech.role}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
