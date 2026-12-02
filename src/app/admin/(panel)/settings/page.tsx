import { getSettings } from "@/lib/data";
import { requireAdmin } from "@/lib/admin";
import { SettingsEditor } from "@/components/settings-editor";

export const metadata = { title: "Website Settings" };

export default async function AdminSettingsPage() {
  await requireAdmin("settings");
  const settings = await getSettings();

  return (
    <SettingsEditor
      initial={settings as Record<string, unknown>}
      groups={[
        {
          title: "Company Profile",
          description: "Core company information used across the website and forms.",
          fields: [
            { key: "companyName", path: "", label: "Company Name", type: "text" },
            { key: "tagline", path: "", label: "Tagline", type: "text" },
            { key: "address", path: "", label: "Address", type: "textarea" },
            { key: "phone", path: "", label: "Phone", type: "text" },
            { key: "email", path: "", label: "Email", type: "email" },
            { key: "whatsapp", path: "", label: "WhatsApp Number", type: "text", help: "Country code + number, digits only for wa.me links." },
          ],
        },
        {
          title: "Social Links",
          description: "Leave empty to hide individual social icons.",
          fields: [
            { key: "social", path: "facebook", label: "Facebook URL", type: "url" },
            { key: "social", path: "instagram", label: "Instagram URL", type: "url" },
            { key: "social", path: "linkedin", label: "LinkedIn URL", type: "url" },
            { key: "social", path: "twitter", label: "X / Twitter URL", type: "url" },
            { key: "social", path: "youtube", label: "YouTube URL", type: "url" },
          ],
        },
        {
          title: "CTA Destinations",
          description: "Default links used by consultation, audit and quote buttons.",
          fields: [
            { key: "ctas", path: "consultation", label: "Consultation", type: "url" },
            { key: "ctas", path: "audit", label: "Website Audit", type: "url" },
            { key: "ctas", path: "quote", label: "Request Quote", type: "url" },
            { key: "ctas", path: "proposal", label: "Request Proposal", type: "url" },
            { key: "ctas", path: "experts", label: "Talk to Experts", type: "url" },
          ],
        },
      ]}
    />
  );
}
