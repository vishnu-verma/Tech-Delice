import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";
import { formatDateTime } from "@/lib/utils";

export const metadata = { title: "Admin Dashboard" };

export default async function AdminDashboardPage() {
  await requireAdmin("dashboard");
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  const [
    totalServices,
    activePackages,
    activeOffers,
    expiringOffers,
    totalEnquiries,
    todayEnquiries,
    pendingFollowUps,
    convertedLeads,
    recentActivities,
    recentEnquiries,
    appointments,
  ] = await Promise.all([
    prisma.service.count({ where: { status: "published" } }),
    prisma.package.count({ where: { isActive: true } }),
    prisma.offer.count({ where: { isActive: true, startDate: { lte: now }, endDate: { gte: now } } }),
    prisma.offer.count({ where: { isActive: true, endDate: { gte: now, lte: weekLater } } }),
    prisma.enquiry.count(),
    prisma.enquiry.count({ where: { createdAt: { gte: today } } }),
    prisma.enquiry.count({ where: { status: { in: ["New Lead", "Follow-up Required", "Contacted"] } } }),
    prisma.enquiry.count({ where: { status: "Converted" } }),
    prisma.activityLog.findMany({ orderBy: { createdAt: "desc" }, take: 10, include: { adminUser: { select: { name: true } } } }),
    prisma.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 6, select: { id: true, name: true, serviceName: true, status: true, createdAt: true } }),
    prisma.appointment.count({ where: { status: { in: ["requested", "confirmed", "rescheduled"] } } }),
  ]);

  const serviceGroups = await prisma.enquiry.groupBy({
    by: ["serviceName"],
    _count: { _all: true },
    orderBy: { _count: { serviceName: "desc" } },
    take: 5,
  });

  const since = new Date(now.getFullYear(), now.getMonth() - 5, 1);
  const monthlyRows = await prisma.enquiry.findMany({
    where: { createdAt: { gte: since } },
    select: { createdAt: true },
  });
  const monthly = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    return { key, label: date.toLocaleString("en-IN", { month: "short" }), count: 0 };
  });
  for (const row of monthlyRows) {
    const key = `${row.createdAt.getFullYear()}-${String(row.createdAt.getMonth() + 1).padStart(2, "0")}`;
    const item = monthly.find((entry) => entry.key === key);
    if (item) item.count += 1;
  }
  const maxMonthly = Math.max(...monthly.map((entry) => entry.count), 1);

  const cards = [
    { label: "Published Services", value: totalServices },
    { label: "Active Packages", value: activePackages },
    { label: "Active Offers", value: activeOffers },
    { label: "Expiring Offers", value: expiringOffers },
    { label: "Total Enquiries", value: totalEnquiries },
    { label: "Today's Enquiries", value: todayEnquiries },
    { label: "Pending Follow-ups", value: pendingFollowUps },
    { label: "Converted Leads", value: convertedLeads },
    { label: "Open Appointments", value: appointments },
  ];

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-brand-border bg-white p-5">
            <p className="text-sm font-semibold text-brand-secondary">{card.label}</p>
            <p className="mt-2 font-heading text-3xl font-extrabold text-brand-heading">{card.value}</p>
          </div>
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border border-brand-border bg-white p-5 xl:col-span-2">
          <h2 className="font-heading text-lg font-bold text-brand-heading">Monthly Enquiry Trend</h2>
          <div className="mt-5 flex h-44 items-end gap-3">
            {monthly.map((entry) => (
              <div key={entry.key} className="flex flex-1 flex-col items-center gap-2">
                <div className="w-full rounded-t-lg bg-brand-primary/80" style={{ height: `${Math.max((entry.count / maxMonthly) * 100, 6)}%` }} title={`${entry.count} enquiries`} />
                <span className="text-xs font-semibold text-brand-secondary">{entry.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-brand-border bg-white p-5">
          <h2 className="font-heading text-lg font-bold text-brand-heading">Most Enquired Services</h2>
          <ul className="mt-4 space-y-3">
            {serviceGroups.length === 0 ? <li className="text-sm text-brand-secondary">No enquiries yet.</li> : null}
            {serviceGroups.map((group) => (
              <li key={group.serviceName ?? "unknown"} className="flex items-center justify-between rounded-lg bg-brand-alt px-3 py-2 text-sm">
                <span className="font-medium text-brand-heading">{group.serviceName ?? "General"}</span>
                <span className="font-bold text-brand-primary">{group._count._all}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="rounded-2xl border border-brand-border bg-white p-5">
          <h2 className="font-heading text-lg font-bold text-brand-heading">Recent Enquiries</h2>
          <ul className="mt-4 divide-y divide-brand-border">
            {recentEnquiries.length === 0 ? <li className="py-4 text-sm text-brand-secondary">No enquiries yet.</li> : null}
            {recentEnquiries.map((enquiry) => (
              <li key={enquiry.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-semibold text-brand-heading">{enquiry.name}</p>
                  <p className="text-brand-secondary">{enquiry.serviceName ?? "General enquiry"}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-brand-text">{enquiry.status}</p>
                  <p className="text-xs text-brand-secondary">{formatDateTime(enquiry.createdAt)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-brand-border bg-white p-5">
          <h2 className="font-heading text-lg font-bold text-brand-heading">Recent Activity</h2>
          <ul className="mt-4 space-y-3">
            {recentActivities.length === 0 ? <li className="text-sm text-brand-secondary">No activity yet.</li> : null}
            {recentActivities.map((activity) => (
              <li key={activity.id} className="rounded-lg bg-brand-alt px-3 py-2 text-sm">
                <p className="font-semibold text-brand-heading">{activity.action} · {activity.entity}</p>
                <p className="text-xs text-brand-secondary">{activity.adminUser?.name ?? "System"} · {formatDateTime(activity.createdAt)}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
