import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";
import { LEAD_STATUSES } from "@/lib/leads";
import { LeadsTable } from "@/components/leads-table";

export const metadata = { title: "Leads & Enquiries" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function param(searchParams: Record<string, string | string[] | undefined>, key: string) {
  const value = searchParams[key];
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function AdminLeadsPage({ searchParams }: { searchParams: SearchParams }) {
  await requireAdmin("leads");
  const params = await searchParams;
  const status = param(params, "status");
  const q = param(params, "q").trim();
  const from = param(params, "from");
  const to = param(params, "to");

  const where = {
    ...(status ? { status } : {}),
    ...(from || to
      ? { createdAt: { ...(from ? { gte: new Date(from) } : {}), ...(to ? { lte: new Date(`${to}T23:59:59`) } : {}) } }
      : {}),
    ...(q
      ? {
          OR: ["name", "email", "phone", "companyName", "serviceName", "packageName"].map((field) => ({
            [field]: { contains: q, mode: "insensitive" as const },
          })),
        }
      : {}),
  };

  const [enquiries, users] = await Promise.all([
    prisma.enquiry.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 300,
      include: { assignedTo: { select: { id: true, name: true } } },
    }),
    prisma.adminUser.findMany({ where: { isActive: true }, orderBy: { name: "asc" }, select: { id: true, name: true, email: true } }),
  ]);

  const rows = enquiries.map((enquiry) => ({
    id: enquiry.id,
    name: enquiry.name,
    companyName: enquiry.companyName,
    email: enquiry.email,
    phone: enquiry.phone,
    websiteUrl: enquiry.websiteUrl,
    serviceName: enquiry.serviceName,
    packageName: enquiry.packageName,
    offerName: enquiry.offerName,
    budget: enquiry.budget,
    requirements: enquiry.requirements,
    source: enquiry.source,
    pageUrl: enquiry.pageUrl,
    ctaSource: enquiry.ctaSource,
    status: enquiry.status,
    assignedToId: enquiry.assignedToId,
    assignedToName: enquiry.assignedTo?.name ?? null,
    estimatedValue: enquiry.estimatedValue?.toString() ?? null,
    nextFollowUpAt: enquiry.nextFollowUpAt?.toISOString() ?? null,
    remarks: enquiry.remarks,
    createdAt: enquiry.createdAt.toISOString(),
  }));

  return (
    <div className="space-y-4">
      <form className="grid gap-3 rounded-2xl border border-brand-border bg-white p-4 md:grid-cols-5" method="get">
        <input name="q" defaultValue={q} placeholder="Search name, email, service…" className="rounded-lg border border-brand-border px-3 py-2 text-sm md:col-span-2" />
        <select name="status" defaultValue={status} className="rounded-lg border border-brand-border px-3 py-2 text-sm">
          <option value="">All statuses</option>
          {LEAD_STATUSES.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <input name="from" type="date" defaultValue={from} className="rounded-lg border border-brand-border px-3 py-2 text-sm" />
        <input name="to" type="date" defaultValue={to} className="rounded-lg border border-brand-border px-3 py-2 text-sm" />
        <div className="flex gap-2 md:col-span-5">
          <button className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white">Filter</button>
          <Link href="/admin/leads" className="rounded-lg border border-brand-border px-4 py-2 text-sm font-semibold text-brand-heading">Reset</Link>
          <a href="/admin/leads/export" className="ml-auto rounded-lg border border-brand-border px-4 py-2 text-sm font-semibold text-brand-heading">Export CSV</a>
        </div>
      </form>
      <LeadsTable rows={rows} users={users.map((user) => ({ id: user.id, label: user.name, description: user.email }))} statuses={[...LEAD_STATUSES]} />
    </div>
  );
}
