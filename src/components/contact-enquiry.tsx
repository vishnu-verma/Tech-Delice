"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm, type EnquiryFormProps } from "@/components/enquiry-form";

export function ContactEnquiry(props: Omit<EnquiryFormProps, "defaultServiceId" | "defaultPackageId" | "defaultOfferId" | "intent" | "ctaSource">) {
  const params = useSearchParams();
  const service = params.get("serviceId") || params.get("service") || "";
  const packageId = params.get("packageId") || "";
  const offerId = params.get("offerId") || "";
  const intent = params.get("intent") || params.get("service") || "contact";

  return (
    <EnquiryForm
      {...props}
      defaultServiceId={service || undefined}
      defaultPackageId={packageId || undefined}
      defaultOfferId={offerId || undefined}
      intent={intent}
      ctaSource={intent}
    />
  );
}
