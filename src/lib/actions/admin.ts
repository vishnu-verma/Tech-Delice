"use server";

import bcrypt from "bcryptjs";
import { revalidatePath, updateTag } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin, logActivity } from "@/lib/admin";
import { ADMIN_ENTITIES } from "@/lib/admin-entities";
import { slugify } from "@/lib/utils";
import type { FormState } from "@/lib/actions/enquiry";

function formValue(formData: FormData, key: string) {
  const item = formData.get(key);
  return typeof item === "string" ? item.trim() : "";
}

function parseJsonField(value: string) {
  if (!value) return null;
  try {
    return JSON.parse(value);
  } catch {
    return undefined;
  }
}

function toDate(value: string) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

async function buildData(moduleKey: string, formData: FormData) {
  const config = ADMIN_ENTITIES[moduleKey];
  const data: Record<string, unknown> = {};
  const errors: Record<string, string[]> = {};

  for (const field of config.fields) {
    const type = field.type ?? "text";
    if (type === "password") continue;

    if (type === "boolean") {
      data[field.key] = formData.get(field.key) === "true" || formData.get(field.key) === "on";
      continue;
    }

    if (type === "multiselect") {
      const values = formData.getAll(field.key).map(String).filter(Boolean);
      data[field.key] = values;
      continue;
    }

    const raw = formValue(formData, field.key);

    if (field.required && !raw) {
      errors[field.key] = [`${field.label} is required`];
      continue;
    }

    if (!raw) {
      if (type === "number") data[field.key] = null;
      else if (type === "datetime") data[field.key] = null;
      else if (type === "relation") data[field.key] = null;
      else data[field.key] = "";
      continue;
    }

    if (type === "number") {
      const num = Number(raw);
      if (Number.isNaN(num)) {
        errors[field.key] = [`${field.label} must be a number`];
        continue;
      }
      data[field.key] = num;
    } else if (type === "datetime") {
      const date = toDate(raw);
      if (date === undefined) {
        errors[field.key] = [`${field.label} must be a valid date`];
        continue;
      }
      data[field.key] = date;
    } else if (type === "json") {
      const parsed = parseJsonField(raw);
      if (parsed === undefined) {
        errors[field.key] = [`${field.label} must be valid JSON`];
        continue;
      }
      data[field.key] = parsed;
    } else {
      data[field.key] = raw;
    }
  }

  if (moduleKey === "users") {
    const password = formValue(formData, "password");
    if (password) {
      if (password.length < 8) errors.password = ["Password must be at least 8 characters"];
      else data.passwordHash = await bcrypt.hash(password, 10);
    }
    delete data.password;
  }

  if (moduleKey === "packages") {
    const price = Number(data.price ?? 0);
    const originalPrice = Number(data.originalPrice ?? price);
    if (price < 0 || originalPrice < 0) errors.price = ["Prices cannot be negative"];
    data.originalPrice = originalPrice || price;
    data.price = price;
  }

  if (moduleKey === "offers") {
    const value = Number(data.value ?? 0);
    const startDate = data.startDate as Date | null;
    const endDate = data.endDate as Date | null;
    if (value <= 0) errors.value = ["Discount value must be greater than zero"];
    if (data.type === "percentage" && value > 100) errors.value = ["Percentage discount cannot exceed 100"];
    if (startDate && endDate && endDate <= startDate) errors.endDate = ["End date must be after start date"];
    if (data.scope === "package" && (!Array.isArray(data.packageIds) || data.packageIds.length === 0)) {
      errors.packageIds = ["Select at least one package for a package offer"];
    }
  }

  if (Object.keys(errors).length > 0) {
    return { data: null, errors };
  }

  delete data.packageIds;
  if ("slug" in data && !data.slug) {
    data.slug = slugify(String(data.name ?? data.title ?? data.question ?? data.pageSlug ?? "item"));
  }

  return { data, errors: null };
}

export async function saveEntity(moduleKey: string, id: string | null, _prev: FormState, formData: FormData): Promise<FormState> {
  const config = ADMIN_ENTITIES[moduleKey];
  if (!config) return { ok: false, message: "Unknown module." };
  const session = await requireAdmin(config.permission);

  const { data, errors } = await buildData(moduleKey, formData);
  if (!data) return { ok: false, message: "Please correct the highlighted fields.", errors: errors ?? undefined };

  const model = (prisma as unknown as Record<string, { create: (args: unknown) => Promise<{ id: string }>; update: (args: unknown) => Promise<{ id: string }> }>)[config.model];

  let savedId = id;
  try {
    if (id) {
      const updated = await model.update({ where: { id }, data });
      savedId = updated.id;
    } else {
      if (moduleKey === "users" && !data.passwordHash) {
        return { ok: false, message: "Password is required for new admin users." };
      }
      const created = await model.create({ data });
      savedId = created.id;
    }

    if (moduleKey === "offers" && savedId) {
      const packageIds = formData.getAll("packageIds").map(String).filter(Boolean);
      await prisma.offerAssignment.deleteMany({ where: { offerId: savedId } });
      if (packageIds.length > 0) {
        await prisma.offerAssignment.createMany({
          data: packageIds.map((packageId) => ({ offerId: savedId as string, packageId })),
        });
      }
    }
  } catch (error) {
    console.error("Failed to save entity", error);
    return { ok: false, message: "Could not save. Check required fields and unique values." };
  }

  await logActivity({
    action: id ? "Update" : "Create",
    entity: config.label,
    entityId: savedId,
    adminUserId: session.userId,
    metadata: { module: moduleKey },
  });

  updateTag("site-data");
  revalidatePath(`/admin/${moduleKey}`);
  revalidatePath("/", "layout");
  return { ok: true, message: `${config.singular} saved successfully.` };
}

export async function deleteEntity(moduleKey: string, id: string, _prev: FormState): Promise<FormState> {
  const config = ADMIN_ENTITIES[moduleKey];
  if (!config) return { ok: false, message: "Unknown module." };
  const session = await requireAdmin(config.permission);
  const model = (prisma as unknown as Record<string, { delete: (args: unknown) => Promise<unknown> }>)[config.model];
  try {
    await model.delete({ where: { id } });
  } catch {
    return { ok: false, message: "Could not delete this record. It may be referenced elsewhere." };
  }
  await logActivity({ action: "Delete", entity: config.label, entityId: id, adminUserId: session.userId, metadata: { module: moduleKey } });
  updateTag("site-data");
  revalidatePath(`/admin/${moduleKey}`);
  revalidatePath("/", "layout");
  return { ok: true, message: `${config.singular} deleted.` };
}
