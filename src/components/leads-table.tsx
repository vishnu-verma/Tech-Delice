"use client";

import { Fragment, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, ChevronUp } from "lucide-react";
import { assignLead, updateLeadDetails, updateLeadStatus } from "@/lib/actions/leads";
import { cn } from "@/lib/utils";

type Option = { id: string; label: string; description?: string };
type LeadRow = {
  id: string;
  name: string;
  companyName: string | null;
  email: string;
  phone: string;
  websiteUrl: string | null;
  serviceName: string | null;
  packageName: string | null;
  offerName: string | null;
  budget: string | null;
  requirements: string | null;
  source: string | null;
  pageUrl: string | null;
  ctaSource: string | null;
  status: string;
  assignedToId: string | null;
  assignedToName: string | null;
  estimatedValue: string | null;
  nextFollowUpAt: string | null;
  remarks: string | null;
  createdAt: string;
};

function LeadDetails({ lead }: { lead: LeadRow }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  return (
    <form
      className="grid gap-3 rounded-xl bg-brand-alt p-4 md:grid-cols-3"
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(async () => {
          const result = await updateLeadDetails(lead.id, formData);
          setMessage(result.message ?? (result.ok ? "Saved" : "Could not save"));
          router.refresh();
        });
      }}
    >
      <label className="block md:col-span-3">
        <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-brand-secondary">Requirements</span>
        <p className="whitespace-pre-wrap rounded-lg border border-brand-border bg-white p-3 text-sm text-brand-text">{lead.requirements || "—"}</p>
      </label>
      <label className="block">
        <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-brand-secondary">Remarks</span>
        <textarea name="remarks" defaultValue={lead.remarks ?? ""} rows={3} className="w-full rounded-lg border border-brand-border px-3 py-2 text-sm" />
      </label>
      <label className="block">
        <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-brand-secondary">Next Follow-up</span>
        <input name="nextFollowUpAt" type="datetime-local" defaultValue={lead.nextFollowUpAt?.slice(0, 16) ?? ""} className="w-full rounded-lg border border-brand-border px-3 py-2 text-sm" />
      </label>
      <label className="block">
        <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-brand-secondary">Estimated Value (₹)</span>
        <input name="estimatedValue" type="number" step="any" defaultValue={lead.estimatedValue ?? ""} className="w-full rounded-lg border border-brand-border px-3 py-2 text-sm" />
      </label>
      <div className="flex items-end gap-3 md:col-span-3">
        <button disabled={pending} className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">{pending ? "Saving…" : "Save Details"}</button>
        {message ? <p className="text-sm text-brand-secondary">{message}</p> : null}
      </div>
    </form>
  );
}

export function LeadsTable({ rows, users, statuses }: { rows: LeadRow[]; users: Option[]; statuses: string[] }) {
  const router = useRouter();
  const [openId, setOpenId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <div className="overflow-hidden rounded-2xl border border-brand-border bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-brand-border text-sm">
          <thead className="bg-brand-alt text-left text-xs uppercase tracking-wide text-brand-secondary">
            <tr>
              <th className="px-4 py-3">Lead</th>
              <th className="px-4 py-3">Service / Package</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Assigned</th>
              <th className="px-4 py-3">Created</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {rows.length === 0 ? (
              <tr><td colSpan={7} className="px-4 py-10 text-center text-brand-secondary">No leads found.</td></tr>
            ) : (
              rows.map((lead) => (
                <Fragment key={lead.id}>
                  <tr className="align-top">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-brand-heading">{lead.name}</p>
                      <p className="text-xs text-brand-secondary">{lead.companyName ?? "—"} · {lead.source ?? "website"}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-brand-text">{lead.serviceName ?? "General"}</p>
                      <p className="text-xs text-brand-secondary">{lead.packageName ?? "—"}{lead.offerName ? ` · ${lead.offerName}` : ""}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-brand-text">{lead.email}</p>
                      <p className="text-xs text-brand-secondary">{lead.phone}</p>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={lead.status}
                        disabled={pending}
                        onChange={(event) => startTransition(async () => { await updateLeadStatus(lead.id, event.target.value); router.refresh(); })}
                        className="rounded-lg border border-brand-border px-2 py-1.5 text-xs font-semibold"
                      >
                        {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={lead.assignedToId ?? ""}
                        disabled={pending}
                        onChange={(event) => startTransition(async () => { await assignLead(lead.id, event.target.value || null); router.refresh(); })}
                        className="rounded-lg border border-brand-border px-2 py-1.5 text-xs"
                      >
                        <option value="">Unassigned</option>
                        {users.map((user) => <option key={user.id} value={user.id}>{user.label}</option>)}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-xs text-brand-secondary">{new Date(lead.createdAt).toLocaleString("en-IN")}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => setOpenId(openId === lead.id ? null : lead.id)} className="inline-flex items-center gap-1 rounded-lg border border-brand-border px-2.5 py-1.5 text-xs font-semibold text-brand-heading">
                        {openId === lead.id ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />} Details
                      </button>
                    </td>
                  </tr>
                  {openId === lead.id ? (
                    <tr className="bg-brand-alt/40">
                      <td colSpan={7} className="px-4 py-4"><LeadDetails lead={lead} /></td>
                    </tr>
                  ) : null}
                </Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
