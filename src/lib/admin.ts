import "server-only";
import { connection } from "next/server";
import { prisma } from "@/lib/db";
import { Prisma } from "@/generated/prisma/client";
import { getAdminSession, type AdminSession } from "@/lib/auth";
import { can } from "@/lib/permissions";

export async function requireAdmin(module?: string): Promise<AdminSession> {
  await connection();
  const session = await getAdminSession();
  if (!session?.userId) throw new Error("Unauthorized");
  if (module && !can(session.permissions, module)) throw new Error("Forbidden");
  return session;
}

export async function logActivity(input: {
  action: string;
  entity: string;
  entityId?: string | null;
  metadata?: unknown;
  adminUserId?: string | null;
}) {
  try {
    await prisma.activityLog.create({
      data: {
        action: input.action,
        entity: input.entity,
        entityId: input.entityId ?? null,
        metadata: input.metadata === undefined ? undefined : (input.metadata as Prisma.InputJsonValue),
        adminUserId: input.adminUserId ?? null,
      },
    });
  } catch (error) {
    console.error("Failed to write activity log", error);
  }
}
