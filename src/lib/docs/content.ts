/**
 * Developer documentation for the website's /docs pages.
 *
 * Every fact here was taken from the backend repository (docs/, README.md,
 * composer.json, .ddev/config.yaml, scripts/) or checked by running the commands
 * against a fresh clone. Where something is not built yet, it is said so.
 *
 * Block types:
 *   p        paragraph (`code` in backticks is rendered as inline code)
 *   list     bullet list
 *   steps    numbered installation steps (see Step)
 *   code     copyable terminal or code block
 *   table    header + rows
 *   note     callout: info | warning | status
 *   details  expandable troubleshooting entry
 *   diagram  one of the named interactive diagrams
 */

export type Step = {
  title: string;
  /** Shell command to copy. Omit for steps that are only checks. */
  command?: string;
  /** What the command does, in plain words. */
  explain: string;
  /** What a successful run looks like. */
  expect: string;
};

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; steps: Step[] }
  | { type: "code"; label?: string; code: string }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; tone: "info" | "warning" | "status"; text: string }
  | { type: "details"; summary: string; blocks: Block[] }
  | { type: "diagram"; name: DiagramName }
  | { type: "image"; src: string; width: number; height: number; alt: string; caption: string };

export type DiagramName =
  | "architecture"
  | "modules"
  | "import-workflow"
  | "data-flow";

export type Section = {
  id: string;
  title: string;
  blocks: Block[];
};

export type DocPage = {
  slug: string;
  title: string;
  summary: string;
  group: "Start" | "Reference" | "Operate" | "Contribute";
  sections: Section[];
};

export const repoName = "Drupal-Open-Data-Analysis-Platform";

export const docPages: DocPage[] = [
  {
    slug: "getting-started",
    title: "Getting Started",
    summary:
      "What the Open Data Analysis Platform is, what works today, and where to go next.",
    group: "Start",
    sections: [
      {
        id: "what-it-is",
        title: "What it is",
        blocks: [
          {
            type: "p",
            text: "The Open Data Analysis Platform (ODA) is a Drupal 12 project that copies public indicators from the World Bank API into its own database, then shows them as Views tables and Charts-module charts. The table and chart pages read the platform's own copy. The GDP dashboard is the exception: it calls the World Bank API when its cache misses.",
          },
          { type: "diagram", name: "data-flow" },
          {
            type: "note",
            tone: "status",
            text: "Built: the data model, the World Bank provider, the import planner, queue, retries and run records. Proof of concept: the table and chart views. Not built: scheduled imports, so the development site holds sample data only. See the Roadmap page.",
          },
        ],
      },
      {
        id: "where-to-go",
        title: "Where to go next",
        blocks: [
          {
            type: "list",
            items: [
              "Run the project locally: Local Installation.",
              "Check your computer first: System Requirements.",
              "Understand the design: Architecture Overview and Module Documentation.",
              "Run the checks before a change: Testing Guide.",
              "Something failed: Troubleshooting.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "local-installation",
    title: "Local Installation",
    summary:
      "Install the backend on your machine with DDEV, step by step, with the expected result for each command.",
    group: "Start",
    sections: [
      {
        id: "before-you-start",
        title: "Before you start",
        blocks: [
          {
            type: "p",
            text: "You need Git, Docker and DDEV on your computer. PHP, Composer, MariaDB and Node.js run inside DDEV's containers, so you do not install them on the host. Check the prerequisites on the System Requirements page first.",
          },
          {
            type: "note",
            tone: "info",
            text: "Source: docs/development-setup.md in the backend repository. The Composer step downloads Drupal core from its git source, so it needs working access to GitHub. See Troubleshooting if it fails."
          },
          {
            type: "note",
            tone: "warning",
            text: "The backend repository is private. You need collaborator access on GitHub before the clone step will work.",
          },
        ],
      },
      {
        id: "install",
        title: "Install",
        blocks: [
          {
            type: "steps",
            steps: [
              {
                title: "Clone the backend repository",
                command:
                  "git clone https://github.com/abubakar2119/Drupal-Open-Data-Analysis-Platform.git\ncd Drupal-Open-Data-Analysis-Platform",
                explain:
                  "Downloads the project into a folder with the same name, then moves into it. All following commands run from this folder.",
                expect:
                  "The folder exists and `git status` reports a clean tree.",
              },
              {
                title: "Start the DDEV containers",
                command: "ddev start",
                explain:
                  "Builds and starts the web and database containers. The first run downloads images and can take several minutes.",
                expect:
                  "`Successfully started oda-platform`, then `Your project can be reached at https://oda-platform.ddev.site`.",
              },
              {
                title: "Install the Composer dependencies",
                command: "ddev composer install",
                explain:
                  "Downloads Drupal, Drush, the Charts module and the development tools. Drupal core is installed from its git source so the tests can run, which makes this step slow the first time. It is cached afterwards.",
                expect: "Composer finishes without an error. The first run is the slowest part of the setup.",
              },
              {
                title: "Install Drupal from the exported configuration",
                command: "ddev exec php scripts/install-site.php --existing-config",
                explain:
                  "Installs Drupal with the minimal profile, then imports the project configuration from config/sync/. Takes about five seconds. Without --existing-config the script installs a bare site with none of this project's configuration.",
                expect:
                  "The script finishes without an error. It creates the user admin with a random password that is never printed.",
              },
              {
                title: "Create a one-time admin login link",
                command: "ddev dr user:login",
                explain:
                  "Prints a one-time login link for the admin user. Use it to sign in without knowing the password.",
                expect: "A URL on the project's domain is printed. Open it in a browser to be signed in.",
              },
              {
                title: "Find the local URL",
                command: "ddev describe",
                explain: "Shows the project URL and the alternative ports.",
                expect: "A first line with the project name and its https:// address, followed by a table of services. The web and db rows show OK."
              },
              {
                title: "Load sample data (optional)",
                command: "ddev dr php:script ../scripts/seed-sample-data.php",
                explain:
                  "Loads 6 areas, 2 indicators and 120 observations from real World Bank responses saved in the repository. Safe to run again: it updates rows instead of duplicating them. This is not a live import.",
                expect: "The script finishes without an error. The sample pages below then show data.",
              },
            ],
          },
        ],
      },
      {
        id: "verify",
        title: "Verify the installation",
        blocks: [
          {
            type: "table",
            head: ["Check", "Command", "Expected result"],
            rows: [
              [
                "Configuration matches the repository",
                "`ddev dr config:status`",
                "No differences reported.",
              ],
              [
                "Drupal is installed and the site responds",
                "Open the URL from `ddev describe`",
                "The home page loads over https.",
              ],
              [
                "Proof-of-concept table",
                "Open `/oda/poc/table`",
                "A table of observations (after the sample data is loaded).",
              ],
              [
                "Proof-of-concept chart",
                "Open `/oda/poc/chart`",
                "A chart with one line per country (after the sample data is loaded).",
              ],
              [
                "Blog section",
                "Open `/blog`",
                "The technical article list, which can be empty on a fresh install.",
              ],
            ],
          },
        ],
      },
      {
        id: "verify-example",
        title: "What the data table looks like",
        blocks: [
          {
            type: "image",
            src: "/images/screenshots/sanitized/chart-explorer-gdp-data-table.png",
            width: 1215,
            height: 602,
            alt: "Table of GDP in current US dollars for the United States, one row per year from 2015 to 2024.",
            caption:
              "The data table under the chart explorer, showing stored sample values for the United States, not live World Bank data. After step 10 (sample data loaded), the chart explorer shows a similar table.",
          },
        ],
      },
      {
        id: "after-install",
        title: "After installation",
        blocks: [
          {
            type: "list",
            items: [
              "Admin login: `ddev dr user:login`, or set your own password before installing with `ODA_ADMIN_PASSWORD='…' ddev exec php scripts/install-site.php --existing-config`.",
              "Run the tests: `ddev phpunit`. See Testing Guide.",
              "Preview World Bank data without storing it: `ddev dr oda:worldbank:preview --indicators=SP.POP.TOTL --areas=BRA --date=2023 --per-page=1 --live`. See World Bank API Integration.",
              "Import World Bank data: not available as a command yet. See Data Import Workflow.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "system-requirements",
    title: "System Requirements",
    summary:
      "The tools you need on your computer, the versions the project uses, and how to check each one.",
    group: "Start",
    sections: [
      {
        id: "host",
        title: "On your computer",
        blocks: [
          {
            type: "table",
            head: ["Tool", "Version used", "Check it with"],
            rows: [
              ["Git", "any recent version", "`git --version`"],
              [
                "Docker",
                "29.x (Docker Desktop or Docker Engine)",
                "`docker --version`, then `docker info` must not report an error",
              ],
              ["DDEV", "1.25.6 (the project type drupal12 needs a recent DDEV)", "`ddev version`"],
            ],
          },
          {
            type: "note",
            tone: "info",
            text: "A host PHP is not needed. The site never runs on the host PHP, because the containers provide PHP 8.5.",
          },
        ],
      },
      {
        id: "inside-ddev",
        title: "Inside DDEV (after `ddev start`)",
        blocks: [
          {
            type: "table",
            head: ["Tool", "Version the project uses", "Check it with"],
            rows: [
              ["PHP", "8.5 (Drupal 12 requires 8.5 or newer)", "`ddev exec php -v`"],
              ["Composer", "2", "`ddev composer --version`"],
              ["MariaDB", "11.8", "`ddev mysql -e 'SELECT VERSION();'`"],
              ["Node.js", "24", "`ddev exec node -v`"],
              ["Drupal core", "12.0.1", "Log in, then open `/admin/reports/status`. Four warnings are expected on a development machine; see the backend docs."],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "architecture",
    title: "Architecture Overview",
    summary:
      "How the modules fit together, what each one owns, and which parts are built or planned.",
    group: "Reference",
    sections: [
      {
        id: "idea",
        title: "The idea in one paragraph",
        blocks: [
          {
            type: "p",
            text: "An importer copies public statistics from an outside source (first: the World Bank) into our own database. A data model stores them as small rows. Views and the Charts module turn those rows into tables and charts. The table and chart pages show only our copy of the data. The GDP dashboard is the exception.",
          },
          { type: "diagram", name: "architecture" },
        ],
      },
      {
        id: "modules",
        title: "Modules and their dependencies",
        blocks: [
          { type: "diagram", name: "modules" },
          {
            type: "note",
            tone: "info",
            text: "Select a module in the diagram to see what it owns and what it does not do.",
          },
        ],
      },
      {
        id: "decisions",
        title: "Decisions behind the design",
        blocks: [
          {
            type: "p",
            text: "The reasons for each major choice are recorded as Architecture Decision Records in the backend's docs/adr/ folder. There are 13 records. Each one states what was decided and why, and four were still waiting for the owner's review when the documentation was last updated.",
          },
        ],
      },
    ],
  },
  {
    slug: "modules",
    title: "Module Documentation",
    summary:
      "The three custom modules, what each provides, and what is not built yet.",
    group: "Reference",
    sections: [
      {
        id: "oda_core",
        title: "oda_core: the shared data model (built)",
        blocks: [
          {
            type: "list",
            items: [
              "Three content entities: Area, Indicator and Observation. See Database Structure.",
              "`ObservationStorage::upsertMultiple()`: the only supported way to write observations in bulk. It is idempotent, transactional and validates before writing.",
              "The DataProvider plugin type: the attribute, the interface, the manager (`plugin.manager.oda_data_provider`), the request and result objects and the exceptions. Every data source implements this contract.",
              "An optional metadata capability (`MetadataAwareProviderInterface`) for providers that can describe their areas and indicators.",
              "A read-only mapper from provider codes to entity IDs (`oda_core.entity_id_mapper`).",
              "Views integration, and the permissions `administer oda data` and `view oda data`.",
            ],
          },
          {
            type: "p",
            text: "oda_core does not depend on any provider. A test fails if its shared provider files name a provider or the importer.",
          },
        ],
      },
      {
        id: "oda_worldbank",
        title: "oda_worldbank: the World Bank provider (built, stores nothing)",
        blocks: [
          {
            type: "list",
            items: [
              "Provider plugin `worldbank`, which implements the oda_core contract.",
              "URL builder, HTTP client, response validator and normalizer. Each one has one job; see World Bank API Integration.",
              "Metadata lookup for areas and indicators, and the metadata adapter used by the importer.",
              "The console command `oda:worldbank:preview`, which prints a response and stores nothing.",
            ],
          },
          {
            type: "note",
            tone: "info",
            text: "A test fails if this module starts to write entities. It depends on oda_core only.",
          },
        ],
      },
      {
        id: "oda_import",
        title: "oda_import: the import pipeline (built in part)",
        blocks: [
          {
            type: "list",
            items: [
              "Metadata synchronization: creates the missing Area and Indicator entities for a plan. It only creates and never overwrites.",
              "Import planner: asks a provider to describe a scope and returns an inspectable plan, with a dry-run mode that stores nothing.",
              "Queue and worker: an approved plan becomes one queue item per request. The worker fetches, normalizes and writes with upsertMultiple().",
              "Bounded retries: four attempts, with a wait that doubles from one minute and is half random. A fault that cannot pass is not retried.",
              "Import runs: one record per run, with each finished request recorded once.",
            ],
          },
          {
            type: "note",
            tone: "status",
            text: "Not built yet: cron scheduling, Dataset configuration, a status page and console commands. Nothing enqueues a plan by itself, and nothing runs the sweep on a schedule.",
          },
        ],
      },
      {
        id: "other",
        title: "Other parts of the site",
        blocks: [
          {
            type: "list",
            items: [
              "Proof-of-concept Views for tables and charts: /oda/poc/table, /oda/poc/chart and /oda/poc/chart-explorer.",
              "The technical_article content type and the /blog listing.",
              "Configuration in config/sync/, with install and sample-data scripts in scripts/.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "world-bank-api",
    title: "World Bank API Integration",
    summary:
      "How the platform asks the World Bank for data, checks the answer and turns it into its own rows.",
    group: "Reference",
    sections: [
      {
        id: "request",
        title: "How a request is made",
        blocks: [
          {
            type: "p",
            text: "The base address is `https://api.worldbank.org/v2`. The API needs no key. Every request uses `format=json`, because the API defaults to XML. The client refuses any other host.",
          },
          {
            type: "code",
            label: "Example addresses the URL builder produces",
            code: "/country/BRA;IND/indicator/SP.POP.TOTL?format=json&date=2020:2022&page=1&per_page=10\n/country?format=json&page=1&per_page=10                      (areas)\n/indicator/SP.POP.TOTL?format=json&page=1&per_page=10          (one indicator)",
          },
          {
            type: "p",
            text: "The provider makes one request per call and never retries. The importer owns retry policy.",
          },
        ],
      },
      {
        id: "preview",
        title: "Preview a response without storing anything",
        blocks: [
          {
            type: "code",
            label: "Address only, nothing is sent",
            code: "ddev dr oda:worldbank:preview --indicators=SP.POP.TOTL --areas=BRA,IND --date=2020:2022",
          },
          {
            type: "code",
            label: "A real request (one at a time; it can take a minute)",
            code: "ddev dr oda:worldbank:preview --indicators=SP.POP.TOTL --areas=BRA --date=2023 --per-page=1 --live",
          },
          {
            type: "code",
            label: "A saved response, with no network",
            code: "ddev dr oda:worldbank:preview --indicators=SP.POP.TOTL --areas=BRA \\\n  --file=modules/custom/oda_worldbank/tests/fixtures/observations-single-country.json",
          },
          {
            type: "p",
            text: "Without --live the command only prints the address. The --file option reads a saved response, and relative paths start in web/.",
          },
          {
            type: "p",
            text: "Options: --kind (observations, areas or indicators), --indicators, --areas, --date, --source, --page, --per-page, --live, --file. Exit code 0 means success, 1 means the request failed or the response is unusable, and 2 means the command line is not valid.",
          },
        ],
      },
      {
        id: "limits",
        title: "Known limits",
        blocks: [
          {
            type: "list",
            items: [
              "Live requests measured 17 to 67 seconds. The client allows 10 seconds to connect and 90 seconds for the whole request.",
              "The five income groups (XD, XM, XN, XT, XY) have no 3-letter code in observation responses. They are resolved through the areas list, but the plain normalize() method still leaves them out.",
              "Forecast status and real null values for a normal country were not seen in live data. Their test fixtures were written from the API documentation.",
              "Body size is checked after download, so the 25 MiB limit does not stop the download itself.",
              "Only one indicator per indicators request, and a limited set of period forms. Other forms are refused rather than guessed.",
              "The preview command is specific to the World Bank. The contract it uses is generic.",
            ],
          },
          {
            type: "note",
            tone: "warning",
            text: "Tests never call the live API. They use saved files in oda_core/tests/fixtures/ and oda_worldbank's fixtures.",
          },
        ],
      },
    ],
  },
  {
    slug: "data-import",
    title: "Data Import Workflow",
    summary:
      "The three stages an import goes through, what is built, and what you can run today.",
    group: "Reference",
    sections: [
      {
        id: "stages",
        title: "The three stages",
        blocks: [
          { type: "diagram", name: "import-workflow" },
          {
            type: "list",
            items: [
              "Plan: ImportPlanner::plan() asks the provider to describe the scope, creates missing areas and indicators, and returns a plan. Nothing is fetched. A dry run stores nothing at all.",
              "Queue: ImportQueue::enqueue() adds one queue item per request. Each item holds the whole plan, so a half-finished plan is safe to resume.",
              "Import: the worker fetches a request page by page, normalizes it with the plan's metadata, looks up entity IDs in bulk and writes with upsertMultiple(). Duplicate runs of the same data change nothing.",
            ],
          },
        ],
      },
      {
        id: "run-today",
        title: "What you can run today",
        blocks: [
          {
            type: "code",
            label: "Preview one request (stores nothing)",
            code: "ddev dr oda:worldbank:preview --indicators=SP.POP.TOTL --areas=BRA --date=2023 --per-page=1 --live",
          },
          {
            type: "code",
            label: "Load the saved sample data",
            code: "ddev dr php:script ../scripts/seed-sample-data.php",
          },
          {
            type: "note",
            tone: "status",
            text: "A plan can only be queued by calling ImportQueue::enqueue() from code. There is no console command for it yet, so a full import of World Bank data is not available to run.",
          },
        ],
      },
      {
        id: "retries",
        title: "Retries and failures",
        blocks: [
          {
            type: "list",
            items: [
              "A request is tried up to four times. The wait starts at one minute and doubles each time, with half of it random.",
              "A fault that cannot pass on retry (for example, an error body from the API) is not retried.",
              "Nothing is retried forever. An item that cannot be read is dropped instead.",
              "Each finished request is recorded once, by a database key, so a queue item that returns after a crash is not counted twice.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "database",
    title: "Database Structure",
    summary:
      "The three content entities, their fields, and the rules the database enforces.",
    group: "Reference",
    sections: [
      {
        id: "entities",
        title: "The three entities",
        blocks: [
          {
            type: "p",
            text: "An Area is a place (a country such as BRA, or an aggregate such as WLD). An Indicator is a measured thing (such as GDP in current US$). An Observation is one number for one indicator, one area and one period.",
          },
          {
            type: "table",
            head: ["Entity", "Field", "Type", "Required", "Notes"],
            rows: [
              ["oda_area", "code", "string, 16", "yes", "Unique. The provider's area code, for example BRA."],
              ["oda_area", "name", "string, 255", "yes", "Display name."],
              ["oda_area", "type", "list", "yes", "country (default) or aggregate. Must be set explicitly by the importer."],
              ["oda_indicator", "provider", "string, 32", "yes", "Source of the code, for example worldbank."],
              ["oda_indicator", "code", "string, 128", "yes", "Provider code, for example NY.GDP.MKTP.CD. Unique together with provider."],
              ["oda_indicator", "name / description / source", "string / text / string", "name yes", "Attribution text is kept in source."],
              ["oda_observation", "indicator, area", "references", "yes", "Point to the entities above."],
              ["oda_observation", "period", "string, 16", "yes", "2022, 2022Q1 or 2022M01. Text on purpose."],
              ["oda_observation", "value", "double", "no", "NULL means the source has no number, which is not the same as 0."],
              ["oda_observation", "obs_status / fetched", "string / timestamp", "fetched yes", "Provider quality flag, and when the value was retrieved."],
            ],
          },
        ],
      },
      {
        id: "rules",
        title: "Database rules",
        blocks: [
          {
            type: "list",
            items: [
              "oda_area: unique code.",
              "oda_indicator: unique (provider, code), so the same code from two providers is two indicators.",
              "oda_observation: unique (indicator, area, period). Importing the same data twice updates rows instead of duplicating them.",
              "The 2-letter codes of income groups are not stored on the area. Adding that field needs a schema change and the owner's approval.",
            ],
          },
          {
            type: "p",
            text: "Observations have no revisions, translations, bundles or labels. They are measurements, not documents.",
          },
        ],
      },
      {
        id: "run-record",
        title: "Import run records",
        blocks: [
          {
            type: "p",
            text: "Each import run is stored as an ImportRun entity, with one record for every request that has finished. A run's status is read from those records. A sweep closes runs that were left open after a crash.",
          },
        ],
      },
    ],
  },
  {
    slug: "testing",
    title: "Testing Guide",
    summary:
      "The automated tests, the code-quality tools, and how to run each one with DDEV.",
    group: "Operate",
    sections: [
      {
        id: "commands",
        title: "Commands",
        blocks: [
          {
            type: "steps",
            steps: [
              {
                title: "Run all custom-module tests",
                command: "ddev phpunit",
                explain:
                  "Runs Drupal core's PHPUnit setup with the DDEV database. Tests use saved fixtures and never call the live World Bank API.",
                expect: "PHPUnit ends with `OK` and no failures or errors.",
              },
              {
                title: "Run one folder",
                command: "ddev phpunit web/modules/custom/oda_core/tests/src/Kernel",
                explain: "Runs only the Kernel tests of oda_core. Use it while working on one area.",
                expect: "Only the Kernel test classes run, and the result ends with `OK`.",
              },
              {
                title: "Run one test method",
                command: "ddev phpunit --filter testUpsertIsIdempotent web/modules/custom/oda_core",
                explain: "Runs one method by name, here the upsert idempotence test.",
                expect: "One test runs and reports `OK`.",
              },
              {
                title: "Coding standards",
                command: "ddev phpcs",
                explain: "Checks the code against the Drupal and DrupalPractice rules in phpcs.xml.dist.",
                expect: "No output and exit code 0.",
              },
              {
                title: "Type checking",
                command: "ddev phpstan",
                explain:
                  "Runs PHPStan twice: the code at level 9 and the tests at level 7. There is no baseline file.",
                expect: "Both passes report `[OK] No errors`.",
              },
              {
                title: "Dependency vulnerabilities",
                command: "ddev composer audit",
                explain: "Checks the installed packages against known security advisories.",
                expect: "`No security vulnerability advisories found`.",
              },
              {
                title: "Validate composer.json",
                command: "ddev composer validate --strict",
                explain: "Checks composer.json against the schema, treating warnings as errors.",
                expect: "The file is reported as valid.",
              },
            ],
          },
        ],
      },
      {
        id: "types",
        title: "Test types",
        blocks: [
          {
            type: "list",
            items: [
              "Unit: plain PHP, no Drupal. Runs in milliseconds.",
              "Kernel: a minimal Drupal with chosen modules and a real database. Most tests are here.",
              "Functional: a full site and browser simulation. The slowest.",
            ],
          },
          {
            type: "p",
            text: "Kernel and Functional tests create temporary tables with a random prefix and remove them afterwards. They never touch the site's tables.",
          },
        ],
      },
    ],
  },
  {
    slug: "troubleshooting",
    title: "Troubleshooting",
    summary:
      "Fixes for the problems developers hit most often with DDEV, Composer and the import tools.",
    group: "Operate",
    sections: [
      {
        id: "entries",
        title: "Common problems",
        blocks: [
          {
            type: "details",
            summary: "ddev start reports that the router did not start (port in use)",
            blocks: [
              {
                type: "p",
                text: "DDEV's router needs host ports 80, 443 and one more. Another program can hold one. The web and database containers may still be running. Find the web container's direct port, then open it:",
              },
              {
                type: "code",
                code: "docker port ddev-oda-platform-web 80/tcp",
              },
              {
                type: "p",
                text: "The port changes after each restart. To fix it properly, free the conflicting port, or change the router ports with `ddev config global`. Those settings apply to all DDEV projects.",
              },
            ],
          },
          {
            type: "details",
            summary: "A file change is not visible inside the container",
            blocks: [
              {
                type: "p",
                text: "The project uses Mutagen file sync, so changes arrive a moment later. Force a sync with `ddev mutagen sync`. New files in .ddev/commands/web/ need `ddev restart`.",
              },
            ],
          },
          {
            type: "details",
            summary: "oda:worldbank:preview says the namespace has no commands",
            blocks: [
              {
                type: "p",
                text: "The module is not enabled. Run `ddev dr en oda_worldbank`. Relative --file paths start in web/.",
              },
            ],
          },
          {
            type: "details",
            summary: "ddev drush: command not found or does nothing",
            blocks: [
              {
                type: "p",
                text: "The project uses Drush 15 through `dr`. There is no `drush` program. Use `ddev dr` instead, for example `ddev dr cache:rebuild`.",
              },
            ],
          },
          {
            type: "details",
            summary: "A chart page is blank",
            blocks: [
              {
                type: "p",
                text: "The Charts module needs a one-line patch for Drupal 12.0.1. Composer applies it automatically. Run `ddev composer install` again, then clear caches with `ddev dr cache:rebuild`.",
              },
            ],
          },
          {
            type: "details",
            summary: "composer install fails while downloading drupal/core from source",
            blocks: [
              {
                type: "p",
                text: "Drupal core is installed from its git source. A clone that fails with `RPC failed` or `Permission denied (publickey)` means GitHub access is not working inside the container. Over HTTPS, a flaky connection can cut the clone off, so retry on a stable network. Over SSH, load your key into DDEV's agent with `ddev auth ssh`, then run `ddev composer install` again. Composer keeps the packages it already downloaded.",
              },
            ],
          },
          {
            type: "details",
            summary: "A package download times out (curl error 28)",
            blocks: [
              {
                type: "p",
                text: "Composer stops with `curl error 28` when one download runs past its time limit. Run `ddev composer install` again. The first install is large, so it can take a long time on a slow connection.",
              },
            ],
          },
          {
            type: "details",
            summary: "Composer install is very slow on the first run",
            blocks: [
              {
                type: "p",
                text: "The first `ddev composer install` downloads Drupal core from git so that the test classes exist. It is large and slow, and then cached. Rerun the same command after a network failure.",
              },
            ],
          },
          {
            type: "details",
            summary: "The World Bank request times out or takes a minute",
            blocks: [
              {
                type: "p",
                text: "Live requests were measured at 17 to 67 seconds, and the client allows 90 seconds in total. Request one indicator and one area with --per-page=1 first. A timeout is reported as retryable, not retried in the command.",
              },
            ],
          },
          {
            type: "details",
            summary: "Start over completely (this deletes the local database)",
            blocks: [
              {
                type: "code",
                label: "Run from the project folder. DDEV asks for confirmation.",
                code: "ddev delete --omit-snapshot\nddev start && ddev composer install\nddev exec php scripts/install-site.php --existing-config\nddev dr php:script ../scripts/seed-sample-data.php",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "contributing",
    title: "Contribution Guidelines",
    summary:
      "The working rules this project follows today: coding standards, configuration workflow, and when to ask first.",
    group: "Contribute",
    sections: [
      {
        id: "before-you-change",
        title: "Before you change anything",
        blocks: [
          {
            type: "list",
            items: [
              "Read the Architecture Decision Records for the area you are changing. Several decisions are still waiting for the owner.",
              "Ask the project owner before changing the database schema, adding fields, or altering a shared contract. Those changes need approval.",
              "Keep provider-specific code in its provider module. oda_core and oda_import must not name a provider.",
            ],
          },
          {
            type: "note",
            tone: "info",
            text: "The backend repository has no CONTRIBUTING file yet. Until one exists, these rules are the working agreement.",
          },
        ],
      },
      {
        id: "standards",
        title: "Coding standards",
        blocks: [
          {
            type: "list",
            items: [
              "Drupal and DrupalPractice coding standards: run `ddev phpcs`.",
              "Type checking with PHPStan: run `ddev phpstan`. Code must pass at level 9.",
              "Every PHP file starts with `declare(strict_types=1);`.",
              "Use dependency injection. Do not call `\\Drupal::service()` inside a class that can receive the service in its constructor.",
              "Comments explain why. The code shows what.",
              "Two-space indentation and LF line endings, from .editorconfig.",
            ],
          },
        ],
      },
      {
        id: "config",
        title: "Configuration workflow",
        blocks: [
          {
            type: "steps",
            steps: [
              {
                title: "Change something in the admin interface",
                explain: "For example, edit a View.",
                expect: "The change is saved in the database only.",
              },
              {
                title: "See what changed",
                command: "ddev dr config:status",
                explain: "Lists the configuration that differs from config/sync/.",
                expect: "The changed configuration is listed.",
              },
              {
                title: "Export it",
                command: "ddev dr config:export",
                explain: "Writes the changes into config/sync/.",
                expect: "The exported files appear in config/sync/ and show up in git status.",
              },
              {
                title: "Review before committing",
                explain: "Read the diff in Git. Never edit the exported files blindly.",
                expect: "Only the intended configuration files are changed.",
              },
            ],
          },
          {
            type: "p",
            text: "To apply configuration someone else changed, run `ddev dr config:import`.",
          },
        ],
      },
      {
        id: "security",
        title: "Security",
        blocks: [
          {
            type: "list",
            items: [
              "Never commit passwords or other credentials. The admin password is never stored in the repository.",
              "web/sites/default/settings.php contains DDEV's database settings through a generated include. Do not add other credentials to it.",
              "If a future provider needs an API key, keep it out of configuration. Use an environment variable or the Key module.",
            ],
          },
        ],
      },
    ],
  },
];

export const docPageBySlug = (slug: string) =>
  docPages.find((page) => page.slug === slug);

export const docGroups = ["Start", "Reference", "Operate", "Contribute"] as const;
