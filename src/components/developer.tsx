import Image from "next/image";
import profilePhoto from "../../public/profile.jpg";
import { externalLinks } from "@/lib/site";
import { buttonPrimary, buttonSecondary, container, eyebrow, h2, section } from "@/lib/ui";
import { ExternalLink } from "./external-link";
import { Tag } from "./badges";

const responsibilities = [
  "Drupal development and custom module development",
  "World Bank API integration and the data provider design",
  "Data architecture: storage model, imports and Views",
  "Testing and code quality with PHPUnit, PHPCS and PHPStan",
  "Documentation and architecture decision records",
  "Open-source contribution",
];

export function Developer() {
  return (
    <section id="developer" aria-labelledby="developer-heading" className={section}>
      <div
        className={`${container} grid grid-cols-1 items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]`}
      >
        <div className="mx-auto w-56 md:w-full md:max-w-[15rem]">
          <Image
            src={profilePhoto}
            alt="Portrait of Abubakar, Drupal developer"
            placeholder="blur"
            className="aspect-square w-full rounded-full border border-slate-200 object-cover dark:border-white/10"
            sizes="(min-width: 768px) 240px, 224px"
          />
        </div>

        <div>
          <p className={eyebrow}>About the developer</p>
          <h2 id="developer-heading" className={h2}>
            Abubakar
          </h2>
          <p className="mt-3 font-semibold text-slate-800 dark:text-slate-200">
            Drupal Developer | PHP Developer | Open-source Contributor
          </p>

          <p className="mt-5 leading-relaxed text-slate-600 dark:text-slate-400">
            I am developing the Open Data Analysis Platform with Drupal 12 and
            the World Bank API. The aim is to make global economic data easier
            to explore, compare and understand, with a structure that other
            data sources can be added to.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-2 text-sm text-slate-700 sm:grid-cols-2 dark:text-slate-300">
            {responsibilities.map((item) => (
              <li key={item} className="flex gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand dark:bg-accent"
                />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {["Drupal", "PHP", "Symfony", "Custom modules", "API integration"].map(
              (skill) => (
                <Tag key={skill}>{skill}</Tag>
              ),
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <ExternalLink href={externalLinks.githubProfile} className={buttonPrimary}>
              GitHub profile
            </ExternalLink>
            <ExternalLink href={externalLinks.drupalProfile} className={buttonSecondary}>
              Drupal.org profile
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}
