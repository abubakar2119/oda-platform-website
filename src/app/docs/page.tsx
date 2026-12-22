import { DocPageView } from "@/components/docs/doc-page";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { docPageBySlug } from "@/lib/docs/content";

export default function DocsIndex() {
  const page = docPageBySlug("getting-started");
  if (!page) throw new Error("getting-started page is missing");
  return (
    <>
      <SiteHeader />
      <main id="main">
        <DocPageView page={page} />
      </main>
      <SiteFooter />
    </>
  );
}
