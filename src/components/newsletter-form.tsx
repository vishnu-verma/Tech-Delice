"use client";

import { useActionState } from "react";
import { subscribeNewsletter, type FormState } from "@/lib/actions/enquiry";

const initialState: FormState = {};

export function NewsletterForm() {
  const [state, formAction, pending] = useActionState(subscribeNewsletter, initialState);

  return (
    <form action={formAction} className="space-y-2">
      <div className="flex gap-2">
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="Enter your email"
          className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-white/60 outline-none focus:border-brand-primary"
        />
        <input type="text" name="hp" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button type="submit" disabled={pending} className="shrink-0 rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white hover:bg-brand-primary-hover disabled:opacity-60">
          {pending ? "…" : "Subscribe"}
        </button>
      </div>
      {state.message ? <p className={`text-xs ${state.ok ? "text-green-300" : "text-red-300"}`}>{state.message}</p> : null}
    </form>
  );
}
