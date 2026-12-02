import { getSettings } from "@/lib/data";
import { requireAdmin } from "@/lib/admin";
import { SettingsEditor } from "@/components/settings-editor";

export const metadata = { title: "Website Content" };

export default async function AdminContentPage() {
  await requireAdmin("content");
  const settings = await getSettings();

  return (
    <SettingsEditor
      initial={settings as Record<string, unknown>}
      groups={[
        {
          title: "Announcement & Offer Bar",
          description: "Top bar message and active offer text shown across the website.",
          fields: [
            { key: "announcement", path: "", label: "Announcement", type: "text" },
            { key: "announcementLink", path: "", label: "Announcement Link", type: "url" },
            { key: "offerText", path: "", label: "Offer Text", type: "text", help: "Short promotional message. Hide when empty." },
          ],
        },
        {
          title: "Homepage Hero",
          description: "Main homepage headline and call-to-action content.",
          fields: [
            { key: "hero", path: "eyebrow", label: "Eyebrow", type: "text" },
            { key: "hero", path: "title", label: "Title", type: "text" },
            { key: "hero", path: "description", label: "Description", type: "textarea" },
            { key: "hero", path: "primaryCta.label", label: "Primary CTA Label", type: "text" },
            { key: "hero", path: "primaryCta.href", label: "Primary CTA Link", type: "url" },
            { key: "hero", path: "secondaryCta.label", label: "Secondary CTA Label", type: "text" },
            { key: "hero", path: "secondaryCta.href", label: "Secondary CTA Link", type: "url" },
            { key: "hero", path: "tertiaryCta.label", label: "Tertiary CTA Label", type: "text" },
            { key: "hero", path: "tertiaryCta.href", label: "Tertiary CTA Link", type: "url" },
          ],
        },
        {
          title: "Trust Statistics",
          description: "Only add genuine, verified business statistics. Leave empty to hide the section.",
          fields: [{ key: "stats", path: "", label: "Statistics (JSON array)", type: "json", help: 'Format: [{"label":"Projects Completed","value":"25+","note":"Verified projects"}]' }],
        },
        {
          title: "Technologies & Industries",
          description: "Homepage technology chips and industry cards. Use JSON arrays of strings.",
          fields: [
            { key: "technologies", path: "", label: "Technologies (JSON array)", type: "json", help: '["Next.js","React","WordPress"]' },
            { key: "industries", path: "", label: "Industries (JSON array)", type: "json", help: '["Retail","Healthcare","Startups"]' },
          ],
        },
        {
          title: "Homepage Section Visibility",
          description: "Turn homepage sections on or off without changing code.",
          fields: [
            { key: "sections", path: "hero", label: "Hero", type: "boolean" },
            { key: "sections", path: "trust", label: "Trust & Stats", type: "boolean" },
            { key: "sections", path: "about", label: "About", type: "boolean" },
            { key: "sections", path: "services", label: "Services", type: "boolean" },
            { key: "sections", path: "whyChoose", label: "Why Choose Us", type: "boolean" },
            { key: "sections", path: "pricing", label: "Pricing", type: "boolean" },
            { key: "sections", path: "offers", label: "Latest Offers", type: "boolean" },
            { key: "sections", path: "portfolio", label: "Portfolio", type: "boolean" },
            { key: "sections", path: "process", label: "Process", type: "boolean" },
            { key: "sections", path: "technologies", label: "Technologies", type: "boolean" },
            { key: "sections", path: "industries", label: "Industries", type: "boolean" },
            { key: "sections", path: "caseStudies", label: "Case Studies", type: "boolean" },
            { key: "sections", path: "testimonials", label: "Testimonials", type: "boolean" },
            { key: "sections", path: "faqs", label: "FAQs", type: "boolean" },
            { key: "sections", path: "blogs", label: "Blogs", type: "boolean" },
            { key: "sections", path: "finalCta", label: "Final CTA", type: "boolean" },
          ],
        },
      ]}
    />
  );
}
