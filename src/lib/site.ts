/**
 * Single source of truth for site-wide facts and external links.
 * Change a URL here; components read from this file.
 */

export const siteUrl = "https://oda-platform-website.vercel.app";
export const siteName = "Open Data Analysis Platform";
export const siteDescription =
  "Explore global economic and development indicators through an open-source data analysis platform powered by Drupal 12 and the World Bank API.";

export const externalLinks = {
  /**
   * Exact GitLab repository URL. Keep null until the owner confirms it.
   * When set, GitLab links appear in the header, hero, contribution section,
   * and footer automatically.
   */
  gitlabRepository: null as string | null,
  githubRepository:
    "https://github.com/abubakar2119/Drupal-Open-Data-Analysis-Platform",
  githubRepositoryBranch: "main",
  githubProfile: "https://github.com/abubakar2119",
  drupalProfile: "https://classic.drupal.org/u/muhammad-abubakar-0",
  worldBankLicence: "https://creativecommons.org/licenses/by/4.0/",
};

export type RepositoryLink = { label: string; href: string };

/** Repository links in display order. GitLab comes first once its URL is set. */
export const repositories: RepositoryLink[] = [
  ...(externalLinks.gitlabRepository
    ? [
        {
          label: "GitLab Repository",
          href: externalLinks.gitlabRepository,
        },
      ]
    : []),
  { label: "GitHub Repository", href: externalLinks.githubRepository },
];

export const primaryRepository = repositories[0];

/** Link to a file in the backend repository (Drupal project). */
export function repoFileUrl(path: string) {
  return `${externalLinks.githubRepository}/blob/${externalLinks.githubRepositoryBranch}/${path}`;
}

export const navItems = [
  { label: "Home", href: "/", id: null },
  { label: "Platform", href: "/#platform", id: "platform" },
  { label: "Features", href: "/#features", id: "features" },
  { label: "Architecture", href: "/#architecture", id: "architecture" },
  { label: "Roadmap", href: "/roadmap", id: null },
  { label: "Docs", href: "/docs", id: null },
  { label: "Developer", href: "/#developer", id: "developer" },
] as const;

/** Documentation that exists in the backend repository (verified paths). */
export const documentation = [
  {
    title: "Architecture",
    description: "The modules, how they depend on each other, and what is built or planned.",
    path: "docs/architecture.md",
  },
  {
    title: "Data Model",
    description: "The tables, keys, uniqueness rules and the bulk write method.",
    path: "docs/data-model.md",
  },
  {
    title: "Development Setup",
    description: "DDEV installation, project commands and troubleshooting.",
    path: "docs/development-setup.md",
  },
  {
    title: "Implementation Roadmap",
    description: "Milestones M0 to M7, with what is done and what comes next.",
    path: "docs/implementation-roadmap.md",
  },
  {
    title: "Views and Charts",
    description: "The proof of concept for tables and charts, and what it showed.",
    path: "docs/poc/views-charts-poc.md",
  },
  {
    title: "Architecture Decisions",
    description: "Decision records that explain why the key choices were made.",
    path: "docs/adr/README.md",
  },
  {
    title: "World Bank API Integration",
    description: "The provider design, request parameters, data contract and limits.",
    path: "docs/world-bank-provider.md",
  },
  {
    title: "Data Provider Contract",
    description: "The plugin interface every data source implements.",
    path: "docs/data-provider-contract.md",
  },
] as const;
