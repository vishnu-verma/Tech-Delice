import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";
import { formatDateTime } from "@/lib/utils";

export const metadata = { title: "Activity Logs" };

export default async function AdminActivityPage() {
  await requireAdmin("activity");
  const logs = await prisma.activityLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
    include: { adminUser: { select: { name: true, email: true } } },
  });

  return (
    <div className="overflow-hidden rounded-2xl border border-brand-border bg-white">
      <table className="min-w-full divide-y divide-brand-border text-sm">
        <thead className="bg-brand-alt text-left text-xs uppercase tracking-wide text-brand-secondary">
          <tr>
            <th className="px-4 py-3">Time</th>
            <th className="px-4 py-3">User</th>
            <th className="px-4 py-3">Action</th>
            <th className="px-4 py-3">Entity</th>
            <th className="px-4 py-3">ID</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-border">
          {logs.length === 0 ? (
            <tr><td colSpan={5} className="px-4 py-10 text-center text-brand-secondary">No activity yet.</td></tr>
          ) : (
            logs.map((log) => (
              <tr key={log.id}>
                <td className="px-4 py-3 text-brand-secondary">{formatDateTime(log.createdAt)}</td>
                <td className="px-4 py-3 font-medium text-brand-heading">{log.adminUser?.name ?? "System"}</td>
                <td className="px-4 py-3">{log.action}</td>
                <td className="px-4 py-3">{log.entity}</td>
                <td className="max-w-[180px] truncate px-4 py-3 text-brand-secondary" title={log.entityId ?? ""}>{log.entityId ?? "—"}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
