"use client";

import { useMemo, useState, useTransition } from "react";
import { saveSettings } from "@/lib/actions/settings";
import { cn } from "@/lib/utils";

type FieldType = "text" | "textarea" | "url" | "email" | "number" | "boolean" | "json";

type SettingField = {
  key: string;
  path: string;
  label: string;
  type?: FieldType;
  help?: string;
};

type Group = {
  title: string;
  description?: string;
  fields: SettingField[];
};

function getPath(obj: unknown, path: string) {
  if (!path) return obj;
  return path.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object" && part in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, obj);
}

function setPath(obj: Record<string, unknown>, path: string, value: unknown) {
  if (!path) return value;
  const parts = path.split(".");
  const rootKey = parts[0];
  const nextRoot = { ...((obj[rootKey] as Record<string, unknown> | undefined) ?? {}) } as Record<string, unknown>;
  let current = nextRoot;
  for (let index = 1; index < parts.length - 1; index += 1) {
    const part = parts[index];
    current[part] = { ...((current[part] as Record<string, unknown> | undefined) ?? {}) };
    current = current[part] as Record<string, unknown>;
  }
  current[parts[parts.length - 1]] = value;
  return { ...obj, [rootKey]: nextRoot };
}

export function SettingsEditor({ groups, initial }: { groups: Group[]; initial: Record<string, unknown> }) {
  const [data, setData] = useState<Record<string, unknown>>(initial);
  const [jsonText, setJsonText] = useState<Record<string, string>>(() => {
    const drafts: Record<string, string> = {};
    for (const group of groups) {
      for (const field of group.fields) {
        if (field.type === "json") {
          drafts[field.key] = JSON.stringify(getPath(initial, field.key) ?? [], null, 2);
        }
      }
    }
    return drafts;
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  const keys = useMemo(() => Array.from(new Set(groups.flatMap((group) => group.fields.map((field) => field.key)))), [groups]);

  function update(key: string, path: string, value: unknown) {
    if (!path) {
      setData((current) => ({ ...current, [key]: value }));
      return;
    }
    setData((current) => setPath(current, `${key}.${path}`, value) as Record<string, unknown>);
  }

  function submit() {
    setError("");
    setMessage("");
    const entries: Array<{ key: string; value: unknown }> = [];
    for (const key of keys) {
      const hasJson = groups.some((group) => group.fields.some((field) => field.key === key && field.type === "json"));
      if (hasJson) {
        try {
          entries.push({ key, value: JSON.parse(jsonText[key] ?? "[]") });
        } catch {
          setError(`${key} must be valid JSON.`);
          return;
        }
      } else {
        entries.push({ key, value: getPath(data, key) ?? data[key] });
      }
    }
    startTransition(async () => {
      const result = await saveSettings(entries);
      if (result.ok) setMessage(result.message ?? "Saved");
      else setError(result.message ?? "Could not save");
    });
  }

  const inputClass = "w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-sm text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20";

  return (
    <div className="space-y-6">
      {message ? <p className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">{message}</p> : null}
      {error ? <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}
      {groups.map((group) => (
        <section key={group.title} className="rounded-2xl border border-brand-border bg-white p-5">
          <div className="mb-5">
            <h2 className="font-heading text-lg font-bold text-brand-heading">{group.title}</h2>
            {group.description ? <p className="mt-1 text-sm text-brand-secondary">{group.description}</p> : null}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {group.fields.map((field) => {
              const fullPath = `${field.key}${field.path ? `.${field.path}` : ""}`;
              const value = getPath(data, fullPath);
              const isJson = field.type === "json";
              return (
                <label key={fullPath} className={cn("block", field.type === "textarea" || isJson ? "md:col-span-2" : "")}>
                  <span className="mb-1 block text-sm font-semibold text-brand-heading">{field.label}</span>
                  {field.type === "boolean" ? (
                    <input
                      type="checkbox"
                      checked={Boolean(value)}
                      onChange={(event) => update(field.key, field.path, event.target.checked)}
                      className="h-4 w-4 rounded border-brand-border text-brand-primary"
                    />
                  ) : isJson ? (
                    <textarea
                      value={jsonText[field.key] ?? ""}
                      onChange={(event) => setJsonText((current) => ({ ...current, [field.key]: event.target.value }))}
                      rows={6}
                      className={cn(inputClass, "font-mono text-xs")}
                    />
                  ) : field.type === "textarea" ? (
                    <textarea
                      value={String(value ?? "")}
                      onChange={(event) => update(field.key, field.path, event.target.value)}
                      rows={4}
                      className={inputClass}
                    />
                  ) : (
                    <input
                      type={field.type === "email" ? "email" : field.type === "url" ? "url" : field.type === "number" ? "number" : "text"}
                      value={String(value ?? "")}
                      onChange={(event) => update(field.key, field.path, field.type === "number" ? Number(event.target.value) : event.target.value)}
                      className={inputClass}
                    />
                  )}
                  {field.help ? <span className="mt-1 block text-xs text-brand-secondary">{field.help}</span> : null}
                </label>
              );
            })}
          </div>
        </section>
      ))}
      <div className="flex justify-end">
        <button onClick={submit} disabled={pending} className="rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-primary-hover disabled:opacity-60">
          {pending ? "Saving…" : "Save Settings"}
        </button>
      </div>
    </div>
  );
}
