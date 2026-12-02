"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { logout } from "@/lib/actions/admin-auth";
import { Logo } from "@/components/logo";

type Module = { key: string; label: string; href: string };

export function AdminShell({
  children,
  user,
  modules,
}: {
  children: ReactNode;
  user: { name: string; email: string; role: string };
  modules: Module[];
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-brand-alt/40 text-brand-text">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col bg-brand-navy text-white lg:flex">
        <div className="border-b border-white/10 px-5 py-5">
          <Logo variant="light" size="sm" />
          <p className="mt-3 text-xs uppercase tracking-[0.18em] text-brand-highlight">Admin Panel</p>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {modules.map((module) => {
              const active = pathname === module.href || (module.href !== "/admin" && pathname.startsWith(module.href));
              return (
                <li key={module.key}>
                  <Link
                    href={module.href}
                    className={cn(
                      "block rounded-lg px-3 py-2 text-sm font-medium transition",
                      active ? "bg-brand-primary text-white" : "text-white/75 hover:bg-white/10 hover:text-white",
                    )}
                  >
                    {module.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="border-t border-white/10 p-4 text-sm">
          <p className="font-semibold">{user.name}</p>
          <p className="text-white/60">{user.role}</p>
          <form action={logout} className="mt-3">
            <button className="w-full rounded-lg bg-white/10 px-3 py-2 text-left text-sm font-medium hover:bg-white/20">
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-brand-border bg-white/90 backdrop-blur">
          <div className="flex items-center justify-between px-4 py-3 lg:px-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-secondary">Tech Delice CMS</p>
              <h1 className="font-heading text-lg font-bold text-brand-heading">{modules.find((m) => pathname === m.href || (m.href !== "/admin" && pathname.startsWith(m.href)))?.label ?? "Dashboard"}</h1>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/" className="hidden rounded-lg border border-brand-border px-3 py-2 text-sm font-semibold text-brand-heading hover:bg-brand-alt sm:block">
                View Website
              </Link>
              <form action={logout} className="lg:hidden">
                <button className="rounded-lg bg-brand-primary px-3 py-2 text-sm font-semibold text-white">Sign out</button>
              </form>
            </div>
          </div>
        </header>
        <main className="px-4 py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
