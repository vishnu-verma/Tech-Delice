"use server";

import { revalidatePath, updateTag } from "next/cache";
import { prisma } from "@/lib/db";
import { Prisma } from "@/generated/prisma/client";
import { requireAdmin, logActivity } from "@/lib/admin";

const ALLOWED_KEYS = new Set([
  "companyName",
  "tagline",
  "phone",
  "email",
  "whatsapp",
  "address",
  "announcement",
  "announcementLink",
  "offerText",
  "social",
  "stats",
  "technologies",
  "industries",
  "hero",
  "ctas",
  "brand",
  "sections",
]);

export async function saveSettings(entries: Array<{ key: string; value: unknown }>) {
  const session = await requireAdmin("settings");
  const saved: string[] = [];
  for (const entry of entries) {
    if (!ALLOWED_KEYS.has(entry.key)) continue;
    await prisma.websiteSetting.upsert({
      where: { key: entry.key },
      update: { value: entry.value as Prisma.InputJsonValue, group: "general" },
      create: { key: entry.key, value: entry.value as Prisma.InputJsonValue, group: "general" },
    });
    saved.push(entry.key);
  }
  await logActivity({ action: "Update", entity: "Website Settings", adminUserId: session.userId, metadata: { keys: saved } });
  updateTag("site-data");
  revalidatePath("/", "layout");
  return { ok: true, message: "Settings saved." };
}
