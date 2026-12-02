"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useActionState } from "react";
import { Pencil, Plus, Search, Trash2, X } from "lucide-react";
import type { AdminEntityConfig, AdminField } from "@/lib/admin-entities";
import { saveEntity, deleteEntity } from "@/lib/actions/admin";
import type { FormState } from "@/lib/actions/enquiry";
import { cn } from "@/lib/utils";

type Option = { id: string; label: string; description?: string };
type Row = Record<string, unknown>;

const initialState: FormState = {};

function cellText(value: unknown) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "object") return JSON.stringify(value).slice(0, 80);
  return String(value);
}

function inputValue(field: AdminField, row: Row | null): string {
  const value = row?.[field.key];
  if (field.type === "json") {
    if (value === null || value === undefined || value === "") return "";
    return typeof value === "string" ? value : JSON.stringify(value, null, 2);
  }
  if (field.type === "datetime" && typeof value === "string") return value.slice(0, 16);
  if (value === null || value === undefined) return "";
  if (field.type === "boolean") return value ? "true" : "";
  return String(value);
}

function Field({
  field,
  row,
  options,
  error,
}: {
  field: AdminField;
  row: Row | null;
  options: Record<string, Option[]>;
  error?: string[];
}) {
  const type = field.type ?? "text";
  const base = "w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-sm text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20";
  const relationOptions = field.relation ? options[field.relation] ?? [] : [];

  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-brand-heading">
        {field.label}
        {field.required ? <span className="text-red-500"> *</span> : null}
      </span>
      {type === "textarea" ? (
        <textarea name={field.key} rows={4} defaultValue={inputValue(field, row)} className={base} placeholder={field.placeholder} />
      ) : type === "json" ? (
        <textarea name={field.key} rows={4} defaultValue={inputValue(field, row)} className={cn(base, "font-mono text-xs")} placeholder={field.placeholder ?? '["Item one", "Item two"]'} />
      ) : type === "boolean" ? (
        <input type="checkbox" name={field.key} value="true" defaultChecked={Boolean(row?.[field.key] ?? (field.key === "isActive" || field.key === "showInMenu" || field.key === "isApproved" || field.key === "isFeatured"))} className="h-4 w-4 rounded border-brand-border text-brand-primary" />
      ) : type === "select" ? (
        <select name={field.key} defaultValue={String(row?.[field.key] ?? "")} className={base}>
          <option value="">Select…</option>
          {(field.options ?? []).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : type === "relation" ? (
        <select name={field.key} defaultValue={String(row?.[field.key] ?? "")} className={base}>
          <option value="">None</option>
          {relationOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
              {option.description ? ` — ${option.description}` : ""}
            </option>
          ))}
        </select>
      ) : type === "multiselect" ? (
        <div className="max-h-48 space-y-2 overflow-y-auto rounded-lg border border-brand-border bg-white p-3">
          {relationOptions.length === 0 ? <p className="text-sm text-brand-secondary">No options available.</p> : null}
          {relationOptions.map((option) => {
            const selected = Array.isArray(row?.[field.key]) ? (row?.[field.key] as string[]) : [];
            return (
              <label key={option.id} className="flex items-start gap-2 text-sm">
                <input type="checkbox" name={field.key} value={option.id} defaultChecked={selected.includes(option.id)} className="mt-1 h-4 w-4 rounded border-brand-border text-brand-primary" />
                <span>
                  <span className="font-medium text-brand-heading">{option.label}</span>
                  {option.description ? <span className="block text-xs text-brand-secondary">{option.description}</span> : null}
                </span>
              </label>
            );
          })}
        </div>
      ) : (
        <input
          name={field.key}
          type={type === "number" ? "number" : type === "datetime" ? "datetime-local" : type === "email" ? "email" : type === "url" ? "url" : type === "password" ? "password" : "text"}
          step={type === "number" ? "any" : undefined}
          defaultValue={inputValue(field, row)}
          className={base}
          placeholder={field.placeholder}
          autoComplete={type === "password" ? "new-password" : undefined}
        />
      )}
      {field.help ? <span className="mt-1 block text-xs text-brand-secondary">{field.help}</span> : null}
      {error?.length ? <span className="mt-1 block text-xs text-red-600">{error.join(" ")}</span> : null}
    </label>
  );
}

function EntityForm({
  module,
  config,
  row,
  options,
  onClose,
  onSaved,
}: {
  module: string;
  config: AdminEntityConfig;
  row: Row | null;
  options: Record<string, Option[]>;
  onClose: () => void;
  onSaved: () => void;
}) {
  const action = saveEntity.bind(null, module, row?.id ? String(row.id) : null);
  const [state, formAction, pending] = useActionState(action, initialState);

  useEffect(() => {
    if (state.ok) onSaved();
  }, [state.ok, onSaved]);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-brand-dark/60 p-4 sm:items-center">
      <div className="my-8 w-full max-w-4xl rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-brand-border px-5 py-4">
          <div>
            <h2 className="font-heading text-xl font-bold text-brand-heading">{row ? `Edit ${config.singular}` : `New ${config.singular}`}</h2>
            <p className="text-sm text-brand-secondary">{config.label}</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-2 hover:bg-brand-alt" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>
        <form action={formAction} className="grid gap-4 px-5 py-5 md:grid-cols-2">
          {state.message ? <p className={cn("md:col-span-2 rounded-lg px-3 py-2 text-sm", state.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700")}>{state.message}</p> : null}
          {config.fields.map((field) => (
            <div key={field.key} className={field.type === "textarea" || field.type === "json" || field.type === "multiselect" ? "md:col-span-2" : ""}>
              <Field field={field} row={row} options={options} error={state.errors?.[field.key]} />
            </div>
          ))}
          <div className="md:col-span-2 flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="rounded-lg border border-brand-border px-4 py-2 text-sm font-semibold text-brand-heading hover:bg-brand-alt">
              Cancel
            </button>
            <button type="submit" disabled={pending} className="rounded-lg bg-brand-primary px-5 py-2 text-sm font-semibold text-white hover:bg-brand-primary-hover disabled:opacity-60">
              {pending ? "Saving…" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function AdminCrud({
  module,
  config,
  rows,
  options,
}: {
  module: string;
  config: AdminEntityConfig;
  rows: Row[];
  options: Record<string, Option[]>;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<Row | null | "new">(null);
  const [deleteTarget, setDeleteTarget] = useState<Row | null>(null);
  const [deleteState, setDeleteState] = useState<FormState>({});
  const [isDeleting, startDelete] = useTransition();
  const pageSize = 10;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) => JSON.stringify(row).toLowerCase().includes(q));
  }, [query, rows]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  function handleSaved() {
    setEditing(null);
    router.refresh();
  }

  function handleDelete() {
    if (!deleteTarget?.id) return;
    startDelete(async () => {
      const state = await deleteEntity(module, String(deleteTarget.id), {});
      setDeleteState(state);
      if (state.ok) {
        setDeleteTarget(null);
        router.refresh();
      }
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-brand-border bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-secondary" />
          <input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Search records…" className="w-full rounded-lg border border-brand-border bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-primary" />
        </div>
        <button onClick={() => setEditing("new")} className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white hover:bg-brand-primary-hover">
          <Plus className="h-4 w-4" /> New {config.singular}
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-brand-border bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-brand-border text-sm">
            <thead className="bg-brand-alt text-left text-xs uppercase tracking-wide text-brand-secondary">
              <tr>
                {config.list.map((column) => (
                  <th key={column.key} className="px-4 py-3 font-semibold">{column.label}</th>
                ))}
                <th className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {visible.length === 0 ? (
                <tr>
                  <td colSpan={config.list.length + 1} className="px-4 py-10 text-center text-brand-secondary">
                    No records found. Create the first {config.singular.toLowerCase()} to get started.
                  </td>
                </tr>
              ) : (
                visible.map((row) => (
                  <tr key={String(row.id)} className="hover:bg-brand-alt/50">
                    {config.list.map((column) => (
                      <td key={column.key} className="max-w-[220px] truncate px-4 py-3 text-brand-text" title={cellText(row[column.key])}>
                        {cellText(row[column.key])}
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => setEditing(row)} className="inline-flex items-center gap-1 rounded-lg border border-brand-border px-2.5 py-1.5 text-xs font-semibold text-brand-heading hover:bg-brand-alt">
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </button>
                        <button onClick={() => { setDeleteState({}); setDeleteTarget(row); }} className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50">
                          <Trash2 className="h-3.5 w-3.5" /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-brand-secondary">
        <span>{filtered.length} record{filtered.length === 1 ? "" : "s"}</span>
        <div className="flex items-center gap-2">
          <button disabled={currentPage <= 1} onClick={() => setPage(currentPage - 1)} className="rounded-lg border border-brand-border px-3 py-1.5 disabled:opacity-50">Prev</button>
          <span>Page {currentPage} of {pageCount}</span>
          <button disabled={currentPage >= pageCount} onClick={() => setPage(currentPage + 1)} className="rounded-lg border border-brand-border px-3 py-1.5 disabled:opacity-50">Next</button>
        </div>
      </div>

      {editing !== null ? (
        <EntityForm
          module={module}
          config={config}
          row={editing === "new" ? null : editing}
          options={options}
          onClose={() => setEditing(null)}
          onSaved={handleSaved}
        />
      ) : null}

      {deleteTarget ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-dark/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">
            <h3 className="font-heading text-lg font-bold text-brand-heading">Delete {config.singular}?</h3>
            <p className="mt-2 text-sm text-brand-secondary">This action cannot be undone.</p>
            {deleteState.message ? <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{deleteState.message}</p> : null}
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={() => setDeleteTarget(null)} className="rounded-lg border border-brand-border px-4 py-2 text-sm font-semibold">Cancel</button>
              <button onClick={handleDelete} disabled={isDeleting} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
                {isDeleting ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
