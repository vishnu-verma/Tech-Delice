import "server-only";
import type { Offer, OfferAssignment, Package, PackageFeature, Service, ServiceCategory } from "@/generated/prisma/client";
import { toNumber } from "@/lib/utils";

export type PricedPackage = Package & {
  service?: (Service & { category?: ServiceCategory | null }) | null;
  features?: PackageFeature[];
  originalPriceNumber: number;
  priceNumber: number;
  finalPrice: number;
  discountAmount: number;
  discountPercent: number;
  activeOffer: (Offer & { assignments?: OfferAssignment[] }) | null;
};

type OfferWithAssignments = Offer & { assignments?: OfferAssignment[] };

export function isOfferActive(offer: Pick<Offer, "isActive" | "startDate" | "endDate">, now = new Date()) {
  return offer.isActive && offer.startDate <= now && offer.endDate >= now;
}

function offerAppliesToPackage(offer: OfferWithAssignments, pkg: Package) {
  if (offer.scope === "website" || offer.scope === "sitewide" || offer.scope === "all") return true;
  if (offer.scope === "service" && offer.serviceId && offer.serviceId === pkg.serviceId) return true;
  if (offer.scope === "package") {
    return (offer.assignments ?? []).some((assignment) => assignment.packageId === pkg.id);
  }
  return false;
}

function discountedPrice(price: number, offer: Offer) {
  const value = toNumber(offer.value);
  if (offer.type === "percentage") {
    const percent = Math.min(Math.max(value, 0), 100);
    return price - (price * percent) / 100;
  }
  return Math.max(price - Math.max(value, 0), 0);
}

export function pricePackage(pkg: Package, offers: OfferWithAssignments[], now = new Date()): PricedPackage {
  const basePrice = toNumber(pkg.price);
  const originalPrice = toNumber(pkg.originalPrice) || basePrice;
  const regularSellingPrice = Math.max(originalPrice, basePrice);

  let best: { offer: OfferWithAssignments; finalPrice: number } | null = null;
  for (const offer of offers) {
    if (!isOfferActive(offer, now)) continue;
    if (!offerAppliesToPackage(offer, pkg)) continue;
    const finalPrice = discountedPrice(regularSellingPrice, offer);
    if (!best || finalPrice < best.finalPrice) {
      best = { offer, finalPrice };
    }
  }

  const finalPrice = best ? Math.max(best.finalPrice, 0) : regularSellingPrice;
  const discountAmount = Math.max(regularSellingPrice - finalPrice, 0);
  const discountPercent = regularSellingPrice > 0 ? Math.round((discountAmount / regularSellingPrice) * 100) : 0;

  return {
    ...pkg,
    originalPriceNumber: regularSellingPrice,
    priceNumber: basePrice,
    finalPrice,
    discountAmount,
    discountPercent,
    activeOffer: best?.offer ?? null,
  };
}

export function getOfferDiscountPreview(price: number, offer: Pick<Offer, "type" | "value">) {
  const finalPrice = discountedPrice(price, offer as Offer);
  return {
    finalPrice,
    discountAmount: Math.max(price - finalPrice, 0),
    discountPercent: price > 0 ? Math.round(((price - finalPrice) / price) * 100) : 0,
  };
}
