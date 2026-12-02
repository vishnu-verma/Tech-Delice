import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getBlogs } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { ButtonLink, Card, Container, PageHero } from "@/components/site-ui";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description: "Articles and resources on websites, SEO, digital marketing and technology from Tech Delice.",
};

export default async function BlogPage() {
  const blogs = await getBlogs();

  return (
    <>
      <PageHero eyebrow="Resources" title="Blog & Insights" description="Practical guidance on websites, SEO, marketing and technology." />
      <section className="py-16">
        <Container>
          {blogs.length === 0 ? (
            <Card className="mx-auto max-w-2xl p-10 text-center">
              <h2 className="font-heading text-2xl font-bold text-brand-heading">Articles coming soon</h2>
              <p className="mt-3 text-brand-secondary">We are preparing helpful resources for businesses.</p>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog) => (
                <Card key={blog.id} className="flex flex-col overflow-hidden">
                  {blog.featuredImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={blog.featuredImage} alt={blog.title} className="aspect-[16/9] w-full object-cover" />
                  ) : (
                    <div className="flex aspect-[16/9] items-center justify-center bg-brand-gradient text-white"><span className="text-4xl font-extrabold opacity-40">TD</span></div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    {blog.category ? <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary">{blog.category}</p> : null}
                    <h2 className="mt-2 font-heading text-xl font-bold text-brand-heading">{blog.title}</h2>
                    {blog.excerpt ? <p className="mt-2 line-clamp-3 text-sm text-brand-secondary">{blog.excerpt}</p> : null}
                    <div className="mt-4 flex items-center justify-between text-xs text-brand-secondary">
                      <span>{blog.author || "Tech Delice"}</span>
                      <span>{formatDate(blog.publishedAt)}</span>
                    </div>
                    <Link href={`/blog/${blog.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:underline">Read More <ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </Card>
              ))}
            </div>
          )}
          <div className="mt-12 text-center"><ButtonLink href="/contact" variant="secondary">Have a question? Contact us</ButtonLink></div>
        </Container>
      </section>
    </>
  );
}
