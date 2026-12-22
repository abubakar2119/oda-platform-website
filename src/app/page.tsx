"use client";

import { useEffect, useState } from "react";
const docs = [
  {
    title: "Architecture",
    description: "Understand the modules and how they work together.",
    link: "https://github.com/abubakar2119/Drupal-Open-Data-Analysis-Platform/blob/main/docs/architecture.md",
    icon: "🏗️",
  },
  {
    title: "Data Model",
    description: "Explore database tables, keys and bulk write methods.",
    link: "https://github.com/abubakar2119/Drupal-Open-Data-Analysis-Platform/blob/main/docs/data-model.md",
    icon: "🗄️",
  },
  {
    title: "Development Setup",
    description: "Installation instructions and development commands.",
    link: "https://github.com/abubakar2119/Drupal-Open-Data-Analysis-Platform/blob/main/docs/development-setup.md",
    icon: "⚙️",
  },
  {
    title: "Implementation Roadmap",
    description: "See completed work and planned improvements.",
    link: "https://github.com/abubakar2119/Drupal-Open-Data-Analysis-Platform/blob/main/docs/implementation-roadmap.md",
    icon: "🗺️",
  },
  {
    title: "Views + Charts",
    description: "Learn about the Views and Charts proof of concept.",
    link: "https://github.com/abubakar2119/Drupal-Open-Data-Analysis-Platform/blob/main/docs/poc/views-charts-poc.md",
    icon: "📊",
  },
  {
    title: "Architecture Decisions",
    description: "Understand why important technical decisions were made.",
    link: "https://github.com/abubakar2119/Drupal-Open-Data-Analysis-Platform/blob/main/docs/adr/README.md",
    icon: "📝",
  },
];

const features = [
  ["🌍", "Global Data", "Explore economic indicators across countries."],
  ["📈", "GDP Analysis", "Explore GDP trends using World Bank data."],
  ["👥", "Population Data", "Compare population data across years."],
  ["🔌", "World Bank API", "Retrieve indicator data from the World Bank."],
  ["⚡", "Caching", "Use Drupal caching to reduce repeated API requests."],
  [
    "📊",
    "Data Visualization",
    "Present information through charts and tables.",
  ],
];

export default function Home() {
  const [dark, setDark] = useState(true);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <main className={dark ? "dark min-h-screen" : "min-h-screen"}>
      <div className="min-h-screen bg-white text-slate-900 transition-colors dark:bg-[#080d19] dark:text-white">
        {/* Navigation */}
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-white/10 dark:bg-[#080d19]/90">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
            <a href="#" className="text-xl font-bold tracking-tight">
              <span className="text-blue-600">ODA</span> Platform
            </a>

            <div className="hidden items-center gap-7 text-sm font-medium md:flex">
              <a href="#about" className="hover:text-blue-500">
                About
              </a>
              <a href="#features" className="hover:text-blue-500">
                Features
              </a>
              <a href="#documentation" className="hover:text-blue-500">
                Documentation
              </a>
              <a href="#technology" className="hover:text-blue-500">
                Technology
              </a>
              <a href="#developer" className="hover:text-blue-500">
                Developer
              </a>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setDark(!dark)}
                aria-label="Toggle dark and light theme"
                className="rounded-full border border-slate-300 px-3 py-2 text-sm dark:border-white/20"
              >
                {dark ? "☀️ Light" : "🌙 Dark"}
              </button>
              <a
                href="https://github.com/abubakar2119/Drupal-Open-Data-Analysis-Platform"
                target="_blank"
                rel="noreferrer"
                className="hidden rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 sm:block"
              >
                GitHub ↗
              </a>
            </div>
          </nav>
        </header>

        {/* Hero */}
        <section className="relative overflow-hidden px-6 py-24 md:py-32">
          <div className="absolute left-1/2 top-0 -z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <div className="mb-7 inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-600 dark:text-blue-300">
              Open Source · Drupal 12 · World Bank API
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-7xl">
              Open Data
              <span className="block text-blue-600">Analysis Platform</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
              Explore global economic data, understand development trends, and
              discover insights through an open-source platform powered by
              Drupal and World Bank indicators.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="#features"
                className="rounded-full bg-blue-600 px-7 py-3.5 font-semibold text-white hover:bg-blue-700"
              >
                Explore Features →
              </a>
              <a
                href="#documentation"
                className="rounded-full border border-slate-300 px-7 py-3.5 font-semibold hover:border-blue-500 dark:border-white/20"
              >
                Read Documentation
              </a>
            </div>

            {/* Dashboard preview */}
            <div className="mx-auto mt-20 max-w-4xl rounded-2xl border border-slate-200 bg-slate-50 p-5 text-left shadow-2xl dark:border-white/10 dark:bg-[#111b2e]">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    DATA OVERVIEW
                  </p>
                  <h2 className="mt-1 text-xl font-bold">
                    Global Economic Indicators
                  </h2>
                </div>
                <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-600 dark:text-green-400">
                  ● World Bank Data
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  ["GDP", "NY.GDP.MKTP.CD", "Economic output"],
                  ["Population", "SP.POP.TOTL", "Population trends"],
                  ["Source", "World Bank", "External data provider"],
                ].map(([title, value, description]) => (
                  <div
                    key={title}
                    className="rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-[#18243a]"
                  >
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {title}
                    </p>
                    <p className="mt-3 text-lg font-bold text-blue-600 dark:text-blue-400">
                      {value}
                    </p>
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#18243a]">
                <div className="mb-5 flex items-center justify-between">
                  <p className="font-semibold">
                    Indicator Visualization Preview
                  </p>
                  <span className="text-xs text-slate-500">
                    Illustrative design
                  </span>
                </div>
                <div className="flex h-36 items-end gap-3">
                  {[35, 55, 42, 72, 60, 88, 68, 96, 78, 100].map(
                    (height, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-md bg-blue-500/80 transition-all hover:bg-blue-400"
                        style={{ height: `${height}%` }}
                      />
                    ),
                  )}
                </div>
                <div className="mt-3 flex justify-between text-xs text-slate-500">
                  <span>2015</span>
                  <span>2017</span>
                  <span>2019</span>
                  <span>2021</span>
                  <span>2024</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="border-y border-slate-200 bg-slate-50 px-6 py-20 dark:border-white/10 dark:bg-[#0d1525]"
        >
          <div className="mx-auto max-w-5xl">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              About the project
            </p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Making global data easier to explore.
            </h2>
            <p className="mt-6 max-w-3xl leading-8 text-slate-600 dark:text-slate-400">
              Open Data Analysis Platform is an open-source project built with
              Drupal 12. It connects to the World Bank API to retrieve economic
              indicators and present information through an accessible data
              exploration experience.
            </p>
            <p className="mt-4 max-w-3xl leading-8 text-slate-600 dark:text-slate-400">
              The project separates data storage, import responsibilities,
              external provider integration and dashboard presentation into
              dedicated components.
            </p>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                What it offers
              </p>
              <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                Platform Features
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-600 dark:text-slate-400">
                Tools and capabilities designed for exploring economic data.
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(([icon, title, description]) => (
                <article
                  key={title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue-500 dark:border-white/10 dark:bg-[#111b2e]"
                >
                  <div className="text-3xl">{icon}</div>
                  <h3 className="mt-5 text-xl font-bold">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Documentation */}
        <section
          id="documentation"
          className="border-y border-slate-200 bg-slate-50 px-6 py-24 dark:border-white/10 dark:bg-[#0d1525]"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                  Learn and explore
                </p>
                <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                  Project Documentation
                </h2>
                <p className="mt-4 text-slate-600 dark:text-slate-400">
                  Technical guides and project decisions from our GitHub
                  repository.
                </p>
              </div>
              <a
                href="https://github.com/abubakar2119/Drupal-Open-Data-Analysis-Platform/tree/main/docs"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-blue-600 hover:underline"
              >
                View all documentation ↗
              </a>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {docs.map((doc) => (
                <a
                  key={doc.title}
                  href={doc.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-500 dark:border-white/10 dark:bg-[#111b2e]"
                >
                  <span className="text-3xl">{doc.icon}</span>
                  <h3 className="mt-5 text-lg font-bold group-hover:text-blue-500">
                    {doc.title} ↗
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {doc.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Technology */}
        <section id="technology" className="px-6 py-24">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Built with
            </p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Technology Stack
            </h2>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              {[
                "Drupal 12",
                "PHP",
                "Symfony",
                "MariaDB",
                "World Bank API",
                "Charts",
                "Views",
                "DDEV",
                "Git",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-200 bg-slate-50 px-6 py-3 font-medium dark:border-white/10 dark:bg-[#111b2e]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* About the Developer */}
        <section
          id="developer"
          className="border-y border-slate-200 bg-slate-50 px-6 py-24 dark:border-white/10 dark:bg-[#0d1525]"
        >
          <div className="mx-auto max-w-5xl">
            <div className="grid items-center gap-10 md:grid-cols-[1fr_2fr]">
              <div className="flex justify-center">
                <div className="h-60 w-60 overflow-hidden rounded-full border-4 border-blue-500/20 shadow-xl">
                  <img
                    src="/profile.jpg"
                    alt="Abubakar - Drupal Developer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                  About the Developer
                </p>

                <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                  Hi, I'm Abubakar.
                </h2>

                <p className="mt-5 leading-8 text-slate-600 dark:text-slate-400">
                  I'm a Drupal developer and open-source contributor passionate
                  about building useful solutions with modern web technologies.
                  I enjoy learning, solving technical challenges and
                  contributing to the Drupal community.
                </p>

                <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                  I'm currently developing the Open Data Analysis Platform with
                  Drupal 12 and the World Bank API. My goal is to make global
                  economic data easier to explore, understand and visualize.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {[
                    "Drupal",
                    "PHP",
                    "Symfony",
                    "Open Source",
                    "API Integration",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium dark:border-white/10 dark:bg-[#111b2e]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="https://github.com/abubakar2119"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                  >
                    GitHub Profile ↗
                  </a>

                  <a
                    href="https://classic.drupal.org/u/muhammad-abubakar-0"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-slate-300 px-6 py-3 font-semibold transition hover:border-blue-500 dark:border-white/20"
                  >
                    Drupal.org Profile ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-5xl rounded-3xl bg-blue-600 px-8 py-14 text-center text-white md:px-16">
            <h2 className="text-3xl font-bold md:text-4xl">
              Explore the project on GitHub.
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100">
              Discover the source code, follow development progress and
              contribute to the project.
            </p>
            <a
              href="https://github.com/abubakar2119/Drupal-Open-Data-Analysis-Platform"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-block rounded-full bg-white px-7 py-3.5 font-bold text-blue-700 hover:bg-blue-50"
            >
              Visit GitHub Repository ↗
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-200 px-6 py-9 dark:border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 text-sm text-slate-500 sm:flex-row">
            <p>© {year} Open Data Analysis Platform.</p>{" "}
            <p>Built with Drupal 12 and open-source technologies.</p>
          </div>
        </footer>
      </div>
    </main>
  );
}
