import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/db";
import { pricePackage, type PricedPackage } from "@/lib/pricing";
import { parseJsonArray, toNumber } from "@/lib/utils";
import type { Offer, Service, ServiceCategory } from "@/generated/prisma/client";

export const SITE_NAME = "Tech Delice";
export const SITE_TAGLINE = "Built on Trust. Driven by Performance.";

export const DEFAULT_SETTINGS = {
  companyName: SITE_NAME,
  tagline: SITE_TAGLINE,
  phone: process.env.COMPANY_PHONE ?? "",
  email: process.env.COMPANY_EMAIL ?? "",
  whatsapp: process.env.WHATSAPP_NUMBER ?? "",
  address: "",
  announcement: "",
  announcementLink: "",
  offerText: "",
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    twitter: "",
    youtube: "",
  },
  stats: [] as Array<{ label: string; value: string; note?: string }>,
  technologies: [] as string[],
  industries: [] as string[],
  hero: {
    eyebrow: "Digital Technology & Marketing Company",
    title: "Your Trusted Partner for Digital Growth.",
    description:
      "Empowering businesses through innovative technology, high-performance websites and result-driven digital marketing solutions.",
    primaryCta: { label: "Get Free Consultation", href: "/contact" },
    secondaryCta: { label: "Explore Our Services", href: "/services" },
    tertiaryCta: { label: "Get Free Website Audit", href: "/website-audit" },
  },
  ctas: {
    consultation: "/contact?service=consultation",
    audit: "/website-audit",
    quote: "/contact?intent=quote",
    proposal: "/contact?intent=proposal",
    experts: "/contact?intent=experts",
  },
  sections: {
    hero: true,
    trust: true,
    about: true,
    services: true,
    whyChoose: true,
    pricing: true,
    offers: true,
    portfolio: true,
    process: true,
    technologies: true,
    industries: true,
    caseStudies: true,
    testimonials: true,
    faqs: true,
    blogs: true,
    finalCta: true,
  },
};

export type SiteSettings = typeof DEFAULT_SETTINGS & Record<string, unknown>;

function mergeSettings(rows: Array<{ key: string; value: unknown }>): SiteSettings {
  const settings: Record<string, unknown> = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
  for (const row of rows) {
    const value = row.value;
    if (value && typeof value === "object" && !Array.isArray(value) && settings[row.key] && typeof settings[row.key] === "object" && !Array.isArray(settings[row.key])) {
      settings[row.key] = { ...(settings[row.key] as object), ...(value as object) };
    } else {
      settings[row.key] = value;
    }
  }
  return settings as SiteSettings;
}

export async function getSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  const rows = await prisma.websiteSetting.findMany();
  return mergeSettings(rows);
}

export async function getSetting<T = unknown>(key: string): Promise<T | undefined> {
  const settings = await getSettings();
  return settings[key] as T | undefined;
}

export async function getServiceCategories() {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  return prisma.serviceCategory.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
    include: {
      services: {
        where: { status: "published", showInMenu: true },
        orderBy: { sortOrder: "asc" },
      },
    },
  });
}

export async function getServiceBySlug(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  return prisma.service.findFirst({
    where: { slug, status: "published" },
    include: {
      category: true,
      packages: {
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
        include: { features: { orderBy: { sortOrder: "asc" } } },
      },
      faqs: { where: { isActive: true }, orderBy: { sortOrder: "asc" } },
      testimonials: { where: { isApproved: true }, orderBy: { sortOrder: "asc" } },
    },
  });
}

export async function getAllServices() {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  return prisma.service.findMany({
    where: { status: "published" },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    include: { category: true },
  });
}

export async function getActiveOffers() {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  const now = new Date();
  return prisma.offer.findMany({
    where: {
      isActive: true,
      startDate: { lte: now },
      endDate: { gte: now },
    },
    orderBy: { endDate: "asc" },
    include: { assignments: true, service: true },
  });
}

export async function getAllOffers() {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  return prisma.offer.findMany({
    orderBy: { createdAt: "desc" },
    include: { assignments: true, service: true },
  });
}

export async function getPackagesWithPrices() {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  const [packages, offers] = await Promise.all([
    prisma.package.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      include: {
        service: { include: { category: true } },
        features: { orderBy: { sortOrder: "asc" } },
      },
    }),
    getActiveOffers(),
  ]);
  return packages.map((pkg) => serializePricedPackage(pricePackage(pkg, offers)));
}

export async function getPortfolioProjects(category?: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  return prisma.portfolioProject.findMany({
    where: {
      status: "published",
      ...(category && category !== "all" ? { category } : {}),
    },
    orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
  });
}

export async function getPortfolioCategories() {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  const projects = await prisma.portfolioProject.findMany({
    where: { status: "published" },
    select: { category: true },
    distinct: ["category"],
  });
  return ["all", ...projects.map((project) => project.category)];
}

export async function getCaseStudies() {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  return prisma.caseStudy.findMany({
    where: { publishedAt: { not: null } },
    orderBy: [{ publishedAt: "desc" }],
    include: { project: true },
  });
}

export async function getCaseStudyBySlug(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  return prisma.caseStudy.findFirst({
    where: { slug, publishedAt: { not: null } },
    include: { project: true },
  });
}

export async function getTestimonials() {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  return prisma.testimonial.findMany({
    where: { isApproved: true },
    orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
  });
}

export async function getTeamMembers() {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  return prisma.teamMember.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function getBlogs() {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  const now = new Date();
  return prisma.blog.findMany({
    where: {
      status: "published",
      OR: [{ publishedAt: { lte: now } }, { publishedAt: null, scheduledAt: null }],
    },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
  });
}

export async function getBlogBySlug(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  return prisma.blog.findFirst({
    where: { slug, status: "published" },
  });
}

export async function getFaqs(serviceId?: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  return prisma.fAQ.findMany({
    where: {
      isActive: true,
      ...(serviceId ? { OR: [{ serviceId }, { serviceId: null }] } : {}),
    },
    orderBy: [{ serviceId: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
  });
}

export async function getPages() {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  return prisma.page.findMany({
    where: { status: "published" },
    orderBy: { title: "asc" },
  });
}

export async function getPageBySlug(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  return prisma.page.findFirst({ where: { slug, status: "published" } });
}

export async function getNavigationMenus(location = "footer") {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  return prisma.navigationMenu.findMany({
    where: { location, isActive: true },
    orderBy: [{ sortOrder: "asc" }, { label: "asc" }],
  });
}

export async function getSeoSetting(pageSlug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  return prisma.sEOSetting.findUnique({ where: { pageSlug } });
}

export async function getPricingNow() {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  return new Date().toISOString();
}

export async function getEnquiryOptions() {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-data");
  const [services, packages] = await Promise.all([
    prisma.service.findMany({
      where: { status: "published" },
      orderBy: { name: "asc" },
      select: { id: true, name: true, slug: true, category: { select: { name: true } } },
    }),
    prisma.package.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" },
      select: { id: true, name: true, price: true, currency: true, service: { select: { name: true } } },
    }),
  ]);
  return { services, packages };
}

export function serviceFeatures(service: Service) {
  return parseJsonArray(service.features);
}

export function serviceBenefits(service: Service) {
  return parseJsonArray(service.benefits);
}

export function serviceScope(service: Service) {
  return parseJsonArray(service.scopeOfWork);
}

export function serviceTechnologies(service: Service) {
  return parseJsonArray(service.technologies);
}

export function packageFeatures(pkg: {
  features?: Array<{ feature?: string | null; isIncluded?: boolean | null }> | null;
  includedFeatures?: unknown;
}) {
  const rows = pkg.features?.filter((feature) => feature.isIncluded && feature.feature).map((feature) => String(feature.feature)) ?? [];
  if (rows.length > 0) return rows;
  return parseJsonArray(pkg.includedFeatures);
}

export function packageExcludedFeatures(pkg: { excludedFeatures?: unknown }) {
  return parseJsonArray(pkg.excludedFeatures);
}

export function serializePricedPackage(pkg: PricedPackage) {
  return {
    ...pkg,
    originalPrice: toNumber(pkg.originalPriceNumber),
    price: toNumber(pkg.priceNumber),
    finalPrice: toNumber(pkg.finalPrice),
    discountAmount: toNumber(pkg.discountAmount),
    discountPercent: pkg.discountPercent,
    activeOffer: pkg.activeOffer
      ? {
          id: pkg.activeOffer.id,
          name: pkg.activeOffer.name,
          type: pkg.activeOffer.type,
          value: toNumber(pkg.activeOffer.value),
          couponCode: pkg.activeOffer.couponCode,
          endDate: pkg.activeOffer.endDate.toISOString(),
        }
      : null,
  };
}

export function serializeServiceCategory(category: ServiceCategory & { services: Service[] }) {
  return {
    ...category,
    services: category.services.map((service) => ({
      id: service.id,
      name: service.name,
      slug: service.slug,
      shortDescription: service.shortDescription,
      icon: service.icon,
    })),
  };
}
