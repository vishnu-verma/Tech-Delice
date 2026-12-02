"use client";

import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/data";

type Settings = SiteSettings;

export function FloatingContact({ settings }: { settings: Settings }) {
  const phoneHref = settings.phone ? `tel:${settings.phone.replace(/[^+\d]/g, "")}` : null;
  const waNumber = settings.whatsapp?.replace(/\D/g, "");
  const waHref = waNumber ? `https://wa.me/${waNumber}` : null;
  const mailHref = settings.email ? `mailto:${settings.email}` : null;

  return (
    <>
      {waHref ? (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed bottom-20 right-4 z-40 hidden rounded-full bg-[#25D366] p-3.5 text-white shadow-lg transition hover:scale-105 lg:block"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
      ) : null}

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-border bg-white/95 px-3 py-2 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-2">
          {phoneHref ? (
            <a href={phoneHref} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand-primary px-3 py-2.5 text-sm font-semibold text-white">
              <Phone className="h-4 w-4" /> Call
            </a>
          ) : null}
          {waHref ? (
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-3 py-2.5 text-sm font-semibold text-white">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          ) : null}
          <Link href="/contact" className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-brand-primary px-3 py-2.5 text-sm font-semibold text-brand-primary">
            <Mail className="h-4 w-4" /> Enquire
          </Link>
        </div>
      </div>
    </>
  );
}
