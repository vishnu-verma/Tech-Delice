import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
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

export default function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-brand-alt/40" aria-busy="true" />}>
      <AuthenticatedAdminPanel>{children}</AuthenticatedAdminPanel>
    </Suspense>
  );
}

async function AuthenticatedAdminPanel({ children }: { children: React.ReactNode }) {
  await connection();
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
