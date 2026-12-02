import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogBySlug, getBlogs, getSettings } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { ButtonLink, Card, Container } from "@/components/site-ui";

export async function generateStaticParams() {
  const blogs = await getBlogs();
  return blogs.length > 0
    ? blogs.map((blog) => ({ slug: blog.slug }))
    : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) return { title: "Blog" };
  return {
    title: blog.metaTitle || blog.title,
    description: blog.metaDescription || blog.excerpt || undefined,
    alternates: blog.canonicalUrl ? { canonical: blog.canonicalUrl } : undefined,
    robots: blog.noindex ? { index: false, follow: false } : undefined,
    openGraph: blog.ogImage ? { images: [blog.ogImage] } : blog.featuredImage ? { images: [blog.featuredImage] } : undefined,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "__placeholder__") notFound();
  const [blog, settings] = await Promise.all([
    getBlogBySlug(slug),
    getSettings(),
  ]);
  if (!blog) notFound();

  return (
    <>
      <section className="bg-brand-gradient py-14 text-white">
        <Container>
          <nav className="text-sm text-white/70" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="hover:text-white">Blog</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{blog.title}</span>
          </nav>
          {blog.category ? <p className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-brand-highlight">{blog.category}</p> : null}
          <h1 className="mt-3 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl">{blog.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-white/70">
            <span>{blog.author || "Tech Delice"}</span>
            {blog.publishedAt ? <span>{formatDate(blog.publishedAt)}</span> : null}
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container className="grid gap-10 lg:grid-cols-3">
          <article className="lg:col-span-2">
            {blog.featuredImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={blog.featuredImage} alt={blog.title} className="mb-8 w-full rounded-2xl border border-brand-border object-cover" />
            ) : null}
            <div className="prose-brand whitespace-pre-line text-brand-secondary">{blog.content || blog.excerpt || "Content coming soon."}</div>
            <div className="mt-10 rounded-2xl border border-brand-border bg-brand-alt p-6">
              <h2 className="font-heading text-xl font-bold text-brand-heading">Need help with this topic?</h2>
              <p className="mt-2 text-sm text-brand-secondary">Talk to Tech Delice about your website, SEO or marketing goals.</p>
              <ButtonLink href={settings.ctas?.consultation || "/contact"} className="mt-4">Get Free Consultation</ButtonLink>
            </div>
          </article>
          <aside className="space-y-6">
            <Card className="p-6">
              <h3 className="font-heading text-lg font-bold text-brand-heading">About the author</h3>
              <p className="mt-2 text-sm text-brand-secondary">{blog.author || "Tech Delice Team"}</p>
            </Card>
            <Card className="bg-brand-gradient p-6 text-white">
              <h3 className="font-heading text-lg font-bold">Explore services</h3>
              <p className="mt-2 text-sm text-white/75">Websites, SEO, marketing and branding solutions.</p>
              <Link href="/services" className="mt-4 inline-flex text-sm font-semibold text-white underline underline-offset-4">View services</Link>
            </Card>
          </aside>
        </Container>
      </section>
    </>
  );
}
