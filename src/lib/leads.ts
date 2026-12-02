export const LEAD_STATUSES = [
  "New Lead",
  "Contacted",
  "Follow-up Required",
  "Meeting Scheduled",
  "Proposal Shared",
  "Negotiation",
  "Converted",
  "Lost",
  "Closed",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];
