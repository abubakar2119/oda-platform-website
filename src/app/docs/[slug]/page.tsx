import { notFound } from "next/navigation";
import { DocPageView } from "@/components/docs/doc-page";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { docPageBySlug, docPages } from "@/lib/docs/content";

export function generateStaticParams() {
  return docPages.map((page) => ({ slug: page.slug }));
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = docPageBySlug(slug);
  if (!page) notFound();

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
