"use client";

import { useActionState } from "react";
import { submitAppointment, type FormState } from "@/lib/actions/enquiry";
import { cn } from "@/lib/utils";

const initialState: FormState = {};

type ServiceOption = { id: string; name: string; category?: { name: string } | null };

export function AppointmentForm({ services, defaultServiceId }: { services: ServiceOption[]; defaultServiceId?: string }) {
  const [state, formAction, pending] = useActionState(submitAppointment, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Full Name *</span>
          <input name="name" required autoComplete="name" className="w-full rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary" />
          {state.errors?.name?.[0] ? <p className="mt-1 text-xs text-red-600">{state.errors.name[0]}</p> : null}
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Company Name</span>
          <input name="companyName" autoComplete="organization" className="w-full rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Email *</span>
          <input name="email" type="email" required autoComplete="email" className="w-full rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary" />
          {state.errors?.email?.[0] ? <p className="mt-1 text-xs text-red-600">{state.errors.email[0]}</p> : null}
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Phone *</span>
          <input name="phone" type="tel" required autoComplete="tel" className="w-full rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary" />
          {state.errors?.phone?.[0] ? <p className="mt-1 text-xs text-red-600">{state.errors.phone[0]}</p> : null}
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Service Interest</span>
          <select name="serviceId" defaultValue={defaultServiceId ?? ""} className="w-full rounded-lg border border-brand-border bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-primary">
            <option value="">General consultation</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>{service.name}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Preferred Date *</span>
          <input name="preferredDate" type="date" required className="w-full rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary" />
          {state.errors?.preferredDate?.[0] ? <p className="mt-1 text-xs text-red-600">{state.errors.preferredDate[0]}</p> : null}
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Preferred Time *</span>
          <select name="preferredTime" required className="w-full rounded-lg border border-brand-border bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-primary">
            <option value="">Select time</option>
            {["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"].map((time) => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>
          {state.errors?.preferredTime?.[0] ? <p className="mt-1 text-xs text-red-600">{state.errors.preferredTime[0]}</p> : null}
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Message</span>
          <textarea name="message" rows={3} className="w-full rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary" />
        </label>
      </div>
      <input type="text" name="hp" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {state.message ? <p className={cn("rounded-lg px-4 py-3 text-sm font-medium", state.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700")}>{state.message}</p> : null}
      <button type="submit" disabled={pending} className="w-full rounded-lg bg-brand-primary px-5 py-3 text-sm font-semibold text-white hover:bg-brand-primary-hover disabled:opacity-60 sm:w-auto">
        {pending ? "Requesting…" : "Request Appointment"}
      </button>
    </form>
  );
}
