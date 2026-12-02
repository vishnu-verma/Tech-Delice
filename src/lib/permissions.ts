export const ADMIN_MODULES = [
  { key: "dashboard", label: "Dashboard" },
  { key: "categories", label: "Service Categories" },
  { key: "services", label: "Services" },
  { key: "packages", label: "Pricing & Packages" },
  { key: "offers", label: "Offers & Discounts" },
  { key: "leads", label: "Leads & Enquiries" },
  { key: "appointments", label: "Appointments" },
  { key: "content", label: "Website Content" },
  { key: "portfolio", label: "Portfolio" },
  { key: "case-studies", label: "Case Studies" },
  { key: "testimonials", label: "Testimonials" },
  { key: "team", label: "Team Members" },
  { key: "blogs", label: "Blogs" },
  { key: "faqs", label: "FAQs" },
  { key: "pages", label: "Pages" },
  { key: "menus", label: "Navigation Menus" },
  { key: "seo", label: "SEO Manager" },
  { key: "media", label: "Media Library" },
  { key: "users", label: "Admin Users" },
  { key: "activity", label: "Activity Logs" },
  { key: "settings", label: "Website Settings" },
] as const;

export type AdminModuleKey = (typeof ADMIN_MODULES)[number]["key"];

export function can(permissions: unknown, module: AdminModuleKey | string) {
  if (!Array.isArray(permissions)) return false;
  return permissions.includes("*") || permissions.includes(module) || permissions.includes("admin");
}
