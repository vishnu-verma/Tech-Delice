import type { MetadataRoute } from "next";
import { getAllServices, getBlogs, getCaseStudies, getPages, getSettings } from "@/lib/data";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [settings, services, blogs, caseStudies, pages] = await Promise.all([
    getSettings(),
    getAllServices(),
    getBlogs(),
    getCaseStudies(),
    getPages(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/services`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/pricing`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/offers`, changeFrequency: "daily", priority: 0.7 },
    { url: `${base}/portfolio`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/case-studies`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/why-choose-us`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/team`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/testimonials`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/careers`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/faqs`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/website-audit`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.8 },
  ];

  const serviceRoutes = services.map((service) => ({
    url: `${base}/services/${service.slug}`,
    lastModified: service.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const blogRoutes = blogs.map((blog) => ({
    url: `${base}/blog/${blog.slug}`,
    lastModified: blog.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const caseStudyRoutes = caseStudies.map((study) => ({
    url: `${base}/case-studies/${study.slug}`,
    lastModified: study.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const pageRoutes = pages.map((page) => ({
    url: `${base}/legal/${page.slug}`,
    lastModified: page.updatedAt,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes, ...caseStudyRoutes, ...pageRoutes];
}
