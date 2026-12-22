import { container, eyebrow, h2, lead, sectionAlt } from "@/lib/ui";
import { Screenshot } from "./screenshot";

export function PlatformScreens() {
  return (
    <section
      id="screens"
      aria-labelledby="screens-heading"
      className={sectionAlt}
    >
      <div className={container}>
        <p className={eyebrow}>The platform in use</p>
        <h2 id="screens-heading" className={h2}>
          Screenshots from the development site
        </h2>
        <p className={lead}>
          The pages below are from the development site. The chart explorer
          draws stored sample data, not live World Bank data. The GDP dashboard
          fetches its values from the World Bank API and caches them for up to
          one hour.
        </p>

        <div className="mt-12 space-y-10">
          <Screenshot
            src="/images/screenshots/sanitized/gdp-dashboard-by-year.png"
            width={1171}
            height={602}
            alt="Bar chart of GDP by year for Iran, Islamic Republic, from 2015 to 2024. A country dropdown is open above the chart."
            caption="The GDP dashboard. Live World Bank values for one country, shown in billions of US dollars and cached for up to an hour. Each bar is scaled to the highest value in the chosen range."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Screenshot
              src="/images/screenshots/sanitized/chart-explorer-gdp-united-states.png"
              width={1215}
              height={602}
              alt="Line chart of GDP in current US dollars for the United States, from 2015 to 2024, rising from about 18 trillion to about 29 trillion."
              caption="Chart explorer (proof of concept): GDP (current US$) for the United States, drawn from stored sample data, not from the live World Bank API."
              sizes="(min-width: 1024px) 560px, 100vw"
            />
            <Screenshot
              src="/images/screenshots/sanitized/chart-explorer-population-united-states.png"
              width={1215}
              height={602}
              alt="Line chart of total population for the United States, from 2015 to 2024, rising from about 322 million to about 340 million. Indicator and area filters are above the chart."
              caption="Chart explorer (proof of concept): total population for the United States, with the indicator and area filters, drawn from stored sample data rather than the live World Bank API."
              sizes="(min-width: 1024px) 560px, 100vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
