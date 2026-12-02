"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { Prisma } from "@/generated/prisma/client";
import { sendEnquiryNotification } from "@/lib/email";

export type FormState = {
  ok?: boolean;
  message?: string;
  errors?: Record<string, string[]>;
};

const enquirySchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  companyName: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(8, "Please enter a valid contact number"),
  websiteUrl: z.string().optional(),
  serviceId: z.string().optional(),
  packageId: z.string().optional(),
  offerId: z.string().optional(),
  budget: z.string().optional(),
  requirements: z.string().optional(),
  intent: z.string().optional(),
  ctaSource: z.string().optional(),
  pageUrl: z.string().optional(),
  utm: z.string().optional(),
  hp: z.string().optional(),
});

function value(formData: FormData, key: string) {
  const item = formData.get(key);
  return typeof item === "string" ? item.trim() : "";
}

function parseUtm(raw: string) {
  if (!raw) return undefined;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : undefined;
  } catch {
    return undefined;
  }
}

export async function submitEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  if (value(formData, "hp")) {
    return { ok: true, message: "Thank you. Your enquiry has been received." };
  }

  const parsed = enquirySchema.safeParse({
    name: value(formData, "name"),
    companyName: value(formData, "companyName"),
    email: value(formData, "email"),
    phone: value(formData, "phone"),
    websiteUrl: value(formData, "websiteUrl"),
    serviceId: value(formData, "serviceId"),
    packageId: value(formData, "packageId"),
    offerId: value(formData, "offerId"),
    budget: value(formData, "budget"),
    requirements: value(formData, "requirements"),
    intent: value(formData, "intent"),
    ctaSource: value(formData, "ctaSource"),
    pageUrl: value(formData, "pageUrl"),
    utm: value(formData, "utm"),
    hp: value(formData, "hp"),
  });

  if (!parsed.success) {
    return { ok: false, message: "Please correct the highlighted fields.", errors: parsed.error.flatten().fieldErrors };
  }

  const data = parsed.data;
  const headerList = await headers();
  const ipAddress = headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? headerList.get("x-real-ip") ?? null;
  const userAgent = headerList.get("user-agent");

  const [service, pkg, offer] = await Promise.all([
    data.serviceId ? prisma.service.findUnique({ where: { id: data.serviceId }, select: { id: true, name: true } }) : null,
    data.packageId ? prisma.package.findUnique({ where: { id: data.packageId }, select: { id: true, name: true } }) : null,
    data.offerId ? prisma.offer.findUnique({ where: { id: data.offerId }, select: { id: true, name: true } }) : null,
  ]);

  const enquiry = await prisma.enquiry.create({
    data: {
      name: data.name,
      companyName: data.companyName || null,
      email: data.email,
      phone: data.phone,
      websiteUrl: data.websiteUrl || null,
      serviceId: service?.id ?? null,
      serviceName: service?.name ?? null,
      packageId: pkg?.id ?? null,
      packageName: pkg?.name ?? null,
      offerId: offer?.id ?? null,
      offerName: offer?.name ?? null,
      budget: data.budget || null,
      requirements: data.requirements || null,
      source: data.ctaSource || data.intent || "website",
      pageUrl: data.pageUrl || null,
      ctaSource: data.ctaSource || null,
      utm: parseUtm(data.utm ?? "") as Prisma.InputJsonValue | undefined,
      status: "New Lead",
      ipAddress,
      userAgent,
    },
  });

  await prisma.leadActivity.create({
    data: { enquiryId: enquiry.id, action: "Enquiry created", note: data.ctaSource || data.intent || "website" },
  });

  await sendEnquiryNotification({
    name: enquiry.name,
    email: enquiry.email,
    phone: enquiry.phone,
    companyName: enquiry.companyName,
    serviceName: enquiry.serviceName,
    packageName: enquiry.packageName,
    offerName: enquiry.offerName,
    requirements: enquiry.requirements,
    pageUrl: enquiry.pageUrl,
  });

  return { ok: true, message: "Thank you. Your enquiry has been received. Our team will contact you shortly." };
}

const newsletterSchema = z.object({ email: z.string().email("Please enter a valid email address"), hp: z.string().optional() });

export async function subscribeNewsletter(_prev: FormState, formData: FormData): Promise<FormState> {
  if (value(formData, "hp")) return { ok: true, message: "Subscribed." };
  const parsed = newsletterSchema.safeParse({ email: value(formData, "email"), hp: value(formData, "hp") });
  if (!parsed.success) return { ok: false, message: "Please enter a valid email address.", errors: parsed.error.flatten().fieldErrors };
  await prisma.subscriber.upsert({
    where: { email: parsed.data.email },
    update: {},
    create: { email: parsed.data.email },
  });
  return { ok: true, message: "Thanks for subscribing." };
}

const appointmentSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  companyName: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(8, "Please enter a valid contact number"),
  serviceId: z.string().optional(),
  preferredDate: z.string().min(1, "Please choose a date"),
  preferredTime: z.string().min(1, "Please choose a time"),
  message: z.string().optional(),
  hp: z.string().optional(),
});

export async function submitAppointment(_prev: FormState, formData: FormData): Promise<FormState> {
  if (value(formData, "hp")) return { ok: true, message: "Appointment request received." };
  const parsed = appointmentSchema.safeParse({
    name: value(formData, "name"),
    companyName: value(formData, "companyName"),
    email: value(formData, "email"),
    phone: value(formData, "phone"),
    serviceId: value(formData, "serviceId"),
    preferredDate: value(formData, "preferredDate"),
    preferredTime: value(formData, "preferredTime"),
    message: value(formData, "message"),
    hp: value(formData, "hp"),
  });
  if (!parsed.success) return { ok: false, message: "Please correct the highlighted fields.", errors: parsed.error.flatten().fieldErrors };

  const service = parsed.data.serviceId
    ? await prisma.service.findUnique({ where: { id: parsed.data.serviceId }, select: { id: true, name: true } })
    : null;

  await prisma.appointment.create({
    data: {
      name: parsed.data.name,
      companyName: parsed.data.companyName || null,
      email: parsed.data.email,
      phone: parsed.data.phone,
      serviceId: service?.id ?? null,
      preferredDate: new Date(parsed.data.preferredDate),
      preferredTime: parsed.data.preferredTime,
      message: parsed.data.message || null,
      status: "requested",
    },
  });

  return { ok: true, message: "Appointment request received. We will confirm the slot shortly." };
}
