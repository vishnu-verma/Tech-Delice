import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPageBySlug, getPages } from "@/lib/data";
import { Container } from "@/components/site-ui";

export async function generateStaticParams() {
  const pages = await getPages();
  return pages.length > 0
    ? pages.map((page) => ({ slug: page.slug }))
    : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPageBySlug(slug);
  if (!page) return { title: "Page" };
  return {
    title: page.metaTitle || page.title,
    description: page.metaDescription || undefined,
    alternates: page.canonicalUrl ? { canonical: page.canonicalUrl } : undefined,
    robots: page.noindex ? { index: false, follow: false } : undefined,
    openGraph: page.ogImage ? { images: [page.ogImage] } : undefined,
  };
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "__placeholder__") notFound();
  const page = await getPageBySlug(slug);
  if (!page) notFound();

  return (
    <section className="py-14">
      <Container className="max-w-4xl">
        <nav className="text-sm text-brand-secondary" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand-primary">Home</Link>
          <span className="mx-2">/</span>
          <span>{page.title}</span>
        </nav>
        <h1 className="mt-4 text-4xl font-extrabold text-brand-heading">{page.title}</h1>
        <div className="prose-brand mt-8 whitespace-pre-line text-brand-secondary">{page.content || "Content coming soon."}</div>
        <p className="mt-10 text-xs text-brand-secondary">Last updated: {new Date(page.updatedAt).toLocaleDateString("en-IN")}</p>
      </Container>
    </section>
  );
}
