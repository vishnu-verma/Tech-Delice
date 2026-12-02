import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { can, ADMIN_MODULES } from "@/lib/permissions";
import { ADMIN_ENTITIES } from "@/lib/admin-entities";
import { AdminShell } from "@/components/admin-shell";

export const instant = false;

const hrefFor = (key: string) => {
  if (key === "dashboard") return "/admin";
  if (key === "leads") return "/admin/leads";
  if (key === "content") return "/admin/content";
  if (key === "settings") return "/admin/settings";
  if (key === "activity") return "/admin/activity";
  if (ADMIN_ENTITIES[key]) return `/admin/${key}`;
  return `/admin/${key}`;
};

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();
  if (!session?.userId) redirect("/admin/login");

  const modules = ADMIN_MODULES.filter((module) => can(session.permissions, module.key)).map((module) => ({
    key: module.key,
    label: module.label,
    href: hrefFor(module.key),
  }));

  return (
    <AdminShell
      user={{ name: session.name, email: session.email, role: session.role }}
      modules={modules}
    >
      {children}
    </AdminShell>
  );
}
