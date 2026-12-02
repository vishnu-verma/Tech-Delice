import { notFound } from "next/navigation";
import { ADMIN_ENTITIES } from "@/lib/admin-entities";
import { requireAdmin } from "@/lib/admin";
import { getAdminRows, getRelationOptions } from "@/lib/admin-data";
import { AdminCrud } from "@/components/admin-crud";

export async function generateMetadata({ params }: { params: Promise<{ module: string }> }) {
  const { module } = await params;
  return { title: ADMIN_ENTITIES[module]?.label ?? "Admin" };
}

export default async function AdminModulePage({ params }: { params: Promise<{ module: string }> }) {
  const { module } = await params;
  const config = ADMIN_ENTITIES[module];
  if (!config) notFound();
  await requireAdmin(config.permission);
  const [rows, options] = await Promise.all([getAdminRows(module), getRelationOptions(config)]);
  return <AdminCrud module={module} config={config} rows={rows as Record<string, unknown>[]} options={options} />;
}
