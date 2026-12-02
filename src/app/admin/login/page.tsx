import type { Metadata } from "next";
import { Logo } from "@/components/logo";
import { AdminLoginForm } from "@/components/admin-login-form";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-gradient px-4 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <div className="mb-8 flex justify-center">
          <Logo size="lg" />
        </div>
        <div className="mb-6 text-center">
          <h1 className="font-heading text-2xl font-extrabold text-brand-heading">Admin Login</h1>
          <p className="mt-2 text-sm text-brand-secondary">Sign in to manage Tech Delice website content, leads and operations.</p>
        </div>
        <AdminLoginForm />
      </div>
    </main>
  );
}
