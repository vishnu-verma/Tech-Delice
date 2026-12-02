"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { createAdminSession, destroyAdminSession } from "@/lib/auth";
import { logActivity } from "@/lib/admin";
import type { FormState } from "@/lib/actions/enquiry";

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { ok: false, message: "Email and password are required." };

  const user = await prisma.adminUser.findUnique({
    where: { email },
    include: { role: true },
  });

  if (!user?.isActive || !user.role) {
    return { ok: false, message: "Invalid email or password." };
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return { ok: false, message: "Invalid email or password." };

  const permissions = Array.isArray(user.role.permissions) ? user.role.permissions.map(String) : [];
  await prisma.adminUser.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  await createAdminSession({
    userId: user.id,
    name: user.name,
    email: user.email,
    role: user.role.name,
    permissions,
  });
  await logActivity({ action: "Login", entity: "AdminUser", entityId: user.id, adminUserId: user.id });
  redirect("/admin");
}

export async function logout() {
  await destroyAdminSession();
  redirect("/admin/login");
}
