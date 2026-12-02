import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

export const ADMIN_COOKIE = "td_admin_session";
const MAX_AGE = 60 * 60 * 24 * 7;

export type AdminSession = {
  userId: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
};

function secret() {
  const value = process.env.SESSION_SECRET;
  if (!value) return null;
  return new TextEncoder().encode(value);
}

export async function createAdminSession(session: AdminSession) {
  const key = secret();
  if (!key) throw new Error("SESSION_SECRET is not configured.");
  const token = await new SignJWT({ ...session })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(key);

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const key = secret();
  if (!key) return null;
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key);
    return {
      userId: String(payload.userId ?? ""),
      name: String(payload.name ?? ""),
      email: String(payload.email ?? ""),
      role: String(payload.role ?? ""),
      permissions: Array.isArray(payload.permissions) ? payload.permissions.map(String) : [],
    };
  } catch {
    return null;
  }
}

export async function destroyAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE);
}
