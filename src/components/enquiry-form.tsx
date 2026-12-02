"use client";

import { useActionState, useEffect, useState } from "react";
import { submitEnquiry, type FormState } from "@/lib/actions/enquiry";
import { cn } from "@/lib/utils";

const initialState: FormState = {};

type ServiceOption = { id: string; name: string; category?: { name: string } | null };
type PackageOption = { id: string; name: string; price: unknown; currency?: string; service?: { name: string } | null };

export type EnquiryFormProps = {
  services: ServiceOption[];
  packages: PackageOption[];
  defaultServiceId?: string;
  defaultPackageId?: string;
  defaultOfferId?: string;
  intent?: string;
  ctaSource?: string;
  title?: string;
  description?: string;
  compact?: boolean;
};

function FieldError({ errors, name }: { errors?: Record<string, string[]>; name: string }) {
  const messages = errors?.[name];
  if (!messages?.length) return null;
  return <p className="mt-1 text-xs text-red-600">{messages[0]}</p>;
}

export function EnquiryForm({
  services,
  packages,
  defaultServiceId,
  defaultPackageId,
  defaultOfferId,
  intent,
  ctaSource,
  title = "Request a Free Consultation",
  description = "Share your requirement and our team will contact you with the next step.",
  compact = false,
}: EnquiryFormProps) {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState);
  const [pageUrl, setPageUrl] = useState("");
  const [utm, setUtm] = useState("");

  useEffect(() => {
    setPageUrl(window.location.href);
    const params = new URLSearchParams(window.location.search);
    const entries = Array.from(params.entries()).filter(([key]) => key.startsWith("utm_"));
    if (entries.length > 0) setUtm(JSON.stringify(Object.fromEntries(entries)));
  }, []);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <h3 className="font-heading text-xl font-bold text-brand-heading">{title}</h3>
        <p className="mt-1 text-sm text-brand-secondary">{description}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Full Name *</span>
          <input name="name" required autoComplete="name" className="w-full rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20" />
          <FieldError errors={state.errors} name="name" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Company Name</span>
          <input name="companyName" autoComplete="organization" className="w-full rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Email Address *</span>
          <input name="email" type="email" required autoComplete="email" className="w-full rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20" />
          <FieldError errors={state.errors} name="email" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Contact Number *</span>
          <input name="phone" type="tel" required autoComplete="tel" className="w-full rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20" />
          <FieldError errors={state.errors} name="phone" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Website URL</span>
          <input name="websiteUrl" type="url" placeholder="https://" className="w-full rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Required Service</span>
          <select name="serviceId" defaultValue={defaultServiceId ?? ""} className="w-full rounded-lg border border-brand-border bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-primary">
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>{service.name}{service.category?.name ? ` — ${service.category.name}` : ""}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Selected Package</span>
          <select name="packageId" defaultValue={defaultPackageId ?? ""} className="w-full rounded-lg border border-brand-border bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-primary">
            <option value="">No package selected</option>
            {packages.map((pkg) => (
              <option key={pkg.id} value={pkg.id}>{pkg.name}{pkg.service?.name ? ` — ${pkg.service.name}` : ""}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Estimated Budget</span>
          <select name="budget" className="w-full rounded-lg border border-brand-border bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-primary">
            <option value="">Select budget</option>
            <option value="Under ₹15,000">Under ₹15,000</option>
            <option value="₹15,000 - ₹50,000">₹15,000 - ₹50,000</option>
            <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
            <option value="₹1,00,000+">₹1,00,000+</option>
            <option value="Custom / Not sure">Custom / Not sure</option>
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-sm font-semibold text-brand-heading">Project Requirements</span>
          <textarea name="requirements" rows={compact ? 3 : 5} placeholder="Tell us about your goals, timeline and expectations…" className="w-full rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20" />
          <FieldError errors={state.errors} name="requirements" />
        </label>
      </div>

      <input type="hidden" name="intent" value={intent ?? ""} />
      <input type="hidden" name="ctaSource" value={ctaSource ?? intent ?? "website"} />
      <input type="hidden" name="offerId" value={defaultOfferId ?? ""} />
      <input type="hidden" name="pageUrl" value={pageUrl} />
      <input type="hidden" name="utm" value={utm} />
      <input type="text" name="hp" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {state.message ? (
        <p className={cn("rounded-lg px-4 py-3 text-sm font-medium", state.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700")}>{state.message}</p>
      ) : null}

      <button type="submit" disabled={pending} className="w-full rounded-lg bg-brand-primary px-5 py-3 text-sm font-semibold text-white hover:bg-brand-primary-hover disabled:opacity-60 sm:w-auto">
        {pending ? "Submitting…" : "Submit Enquiry"}
      </button>
      <p className="text-xs text-brand-secondary">Your details are used only to respond to your enquiry.</p>
    </form>
  );
}
