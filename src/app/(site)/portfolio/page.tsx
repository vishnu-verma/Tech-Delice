import type { Metadata } from "next";
import { getPortfolioCategories, getPortfolioProjects, getSettings } from "@/lib/data";
import { ButtonLink, Container, PageHero } from "@/components/site-ui";
import { PortfolioFilter, type PortfolioItem } from "@/components/portfolio-filter";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore Tech Delice websites, e-commerce, SEO, social media and branding projects.",
};

export default async function PortfolioPage() {
  const [projects, categories, settings] = await Promise.all([getPortfolioProjects(), getPortfolioCategories(), getSettings()]);
  const items: PortfolioItem[] = projects.map((project) => ({
    id: project.id,
    title: project.title,
    slug: project.slug,
    category: project.category,
    description: project.description,
    image: project.image,
    projectUrl: project.projectUrl,
    results: project.results,
    isFeatured: project.isFeatured,
  }));

  return (
    <>
      <PageHero eyebrow="Our Work" title="Portfolio built on real projects" description="Filter by category to see websites, e-commerce stores, SEO, social media and branding work.">
        <ButtonLink href={settings.ctas?.quote || "/contact?intent=quote"} className="bg-white px-6 py-3 text-base text-brand-heading hover:bg-brand-alt">Request Similar Work</ButtonLink>
      </PageHero>
      <section className="py-16">
        <Container>
          <PortfolioFilter projects={items} categories={categories} />
        </Container>
      </section>
    </>
  );
}
