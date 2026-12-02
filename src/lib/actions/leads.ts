"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin, logActivity } from "@/lib/admin";
import { toNumber } from "@/lib/utils";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/leads";

export async function updateLeadStatus(id: string, status: string) {
  await requireAdmin("leads");
  if (!LEAD_STATUSES.includes(status as LeadStatus)) return { ok: false, message: "Invalid status" };
  await prisma.enquiry.update({ where: { id }, data: { status } });
  await prisma.leadActivity.create({ data: { enquiryId: id, action: "Status updated", note: status } });
  revalidatePath("/admin/leads");
  return { ok: true };
}

export async function assignLead(id: string, assignedToId: string | null) {
  const session = await requireAdmin("leads");
  await prisma.enquiry.update({ where: { id }, data: { assignedToId: assignedToId || null } });
  await prisma.leadActivity.create({
    data: { enquiryId: id, action: "Assignment updated", adminUserId: session.userId, note: assignedToId ?? "Unassigned" },
  });
  revalidatePath("/admin/leads");
  return { ok: true };
}

export async function updateLeadDetails(id: string, formData: FormData) {
  const session = await requireAdmin("leads");
  const remarks = String(formData.get("remarks") ?? "").trim();
  const followUp = String(formData.get("nextFollowUpAt") ?? "");
  const estimatedValue = String(formData.get("estimatedValue") ?? "");
  await prisma.enquiry.update({
    where: { id },
    data: {
      remarks: remarks || null,
      nextFollowUpAt: followUp ? new Date(followUp) : null,
      estimatedValue: estimatedValue ? toNumber(estimatedValue) : null,
    },
  });
  await prisma.leadActivity.create({ data: { enquiryId: id, action: "Lead details updated", adminUserId: session.userId } });
  revalidatePath("/admin/leads");
  return { ok: true, message: "Lead updated." };
}
