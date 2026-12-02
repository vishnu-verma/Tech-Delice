import { getAdminSession } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { prisma } from "@/lib/db";

function csv(value: unknown) {
  const text = value === null || value === undefined ? "" : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET() {
  const session = await getAdminSession();
  if (!session || !can(session.permissions, "leads")) {
    return new Response("Unauthorized", { status: 401 });
  }

  const enquiries = await prisma.enquiry.findMany({ orderBy: { createdAt: "desc" } });
  const headers = [
    "Name",
    "Company",
    "Email",
    "Phone",
    "Website",
    "Service",
    "Package",
    "Offer",
    "Budget",
    "Status",
    "Assigned To",
    "Estimated Value",
    "Next Follow-up",
    "Source",
    "Page URL",
    "CTA Source",
    "Created At",
  ];

  const lines = [headers.map(csv).join(",")];
  for (const enquiry of enquiries) {
    lines.push(
      [
        enquiry.name,
        enquiry.companyName,
        enquiry.email,
        enquiry.phone,
        enquiry.websiteUrl,
        enquiry.serviceName,
        enquiry.packageName,
        enquiry.offerName,
        enquiry.budget,
        enquiry.status,
        enquiry.assignedToId,
        enquiry.estimatedValue?.toString(),
        enquiry.nextFollowUpAt?.toISOString(),
        enquiry.source,
        enquiry.pageUrl,
        enquiry.ctaSource,
        enquiry.createdAt.toISOString(),
      ]
        .map(csv)
        .join(","),
    );
  }

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="tech-delice-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
