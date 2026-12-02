import "server-only";
import { prisma } from "@/lib/db";
import { ADMIN_ENTITIES, type AdminEntityConfig } from "@/lib/admin-entities";

function serializeValue(value: unknown): unknown {
  if (value === null || value === undefined) return value;
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "bigint") return value.toString();
  if (typeof value === "object") {
    if ("toNumber" in value && typeof (value as { toNumber?: unknown }).toNumber === "function") {
      return Number((value as { toNumber: () => number }).toNumber());
    }
    if (Array.isArray(value)) return value.map(serializeValue);
    const output: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
      output[key] = serializeValue(item);
    }
    return output;
  }
  return value;
}

function decorate(row: Record<string, unknown>) {
  const output = { ...row } as Record<string, unknown>;
  const category = output.category as { name?: string } | null;
  const service = output.service as { name?: string } | null;
  const project = output.project as { title?: string } | null;
  const role = output.role as { name?: string } | null;
  const assignedTo = output.assignedTo as { name?: string } | null;
  const parent = output.parent as { name?: string } | null;
  if (category?.name) output.categoryName = category.name;
  if (service?.name) output.serviceName = service.name;
  if (project?.title) output.projectName = project.title;
  if (role?.name) output.roleName = role.name;
  if (assignedTo?.name) output.assignedToName = assignedTo.name;
  if (parent?.name) output.parentName = parent.name;
  return output;
}

export async function getAdminRows(key: string) {
  const config = ADMIN_ENTITIES[key];
  if (!config) return [];
  const model = (prisma as unknown as Record<string, { findMany: (args?: unknown) => Promise<unknown[]> }>)[config.model];
  const rows = await model.findMany({
    orderBy: config.orderBy,
    include: config.include,
  });
  return (rows as Array<Record<string, unknown>>).map((row) => serializeValue(decorate(row)));
}

export async function getRelationOptions(config: AdminEntityConfig) {
  const relations = new Set(config.fields.map((field) => field.relation).filter(Boolean) as string[]);
  const options: Record<string, Array<{ id: string; label: string; description?: string }>> = {};

  if (relations.has("categories")) {
    const rows = await prisma.serviceCategory.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true, slug: true } });
    options.categories = rows.map((row) => ({ id: row.id, label: row.name, description: row.slug }));
  }
  if (relations.has("services")) {
    const rows = await prisma.service.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true, slug: true, status: true },
    });
    options.services = rows.map((row) => ({ id: row.id, label: row.name, description: row.status }));
  }
  if (relations.has("packages")) {
    const rows = await prisma.package.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" },
      select: { id: true, name: true, service: { select: { name: true } } },
    });
    options.packages = rows.map((row) => ({ id: row.id, label: row.name, description: row.service?.name ?? undefined }));
  }
  if (relations.has("users")) {
    const rows = await prisma.adminUser.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" },
      select: { id: true, name: true, email: true },
    });
    options.users = rows.map((row) => ({ id: row.id, label: row.name, description: row.email }));
  }
  if (relations.has("roles")) {
    const rows = await prisma.role.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true, description: true } });
    options.roles = rows.map((row) => ({ id: row.id, label: row.name, description: row.description ?? undefined }));
  }
  if (relations.has("projects")) {
    const rows = await prisma.portfolioProject.findMany({
      orderBy: { title: "asc" },
      select: { id: true, title: true, category: true },
    });
    options.projects = rows.map((row) => ({ id: row.id, label: row.title, description: row.category }));
  }

  return options;
}
