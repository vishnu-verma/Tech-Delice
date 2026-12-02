"use client";

import { useActionState } from "react";
import { login } from "@/lib/actions/admin-auth";
import type { FormState } from "@/lib/actions/enquiry";

const initialState: FormState = {};

export function AdminLoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {state.message ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.message}</p> : null}
      <label className="block">
        <span className="mb-1 block text-sm font-semibold text-brand-heading">Email</span>
        <input name="email" type="email" required autoComplete="email" className="w-full rounded-lg border border-brand-border px-3 py-2 text-sm outline-none focus:border-brand-primary" />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold text-brand-heading">Password</span>
        <input name="password" type="password" required autoComplete="current-password" className="w-full rounded-lg border border-brand-border px-3 py-2 text-sm outline-none focus:border-brand-primary" />
      </label>
      <button type="submit" disabled={pending} className="w-full rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-primary-hover disabled:opacity-60">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
