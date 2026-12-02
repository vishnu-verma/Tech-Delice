"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Mail, Menu, MessageCircle, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type NavService = {
  name: string;
  slug: string;
  shortDescription?: string | null;
};

export type NavCategory = {
  name: string;
  slug: string;
  description?: string | null;
  services: NavService[];
};

export type MobileNavProps = {
  categories: NavCategory[];
  phone?: string;
  email?: string;
  whatsapp?: string;
  ctas: { consultation: string; audit: string; quote: string };
};

export function MobileNav({ categories, phone, email, whatsapp, ctas }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const waLink = whatsapp ? `https://wa.me/${whatsapp.replace(/\D/g, "")}` : null;

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="rounded-lg border border-brand-border p-2 text-brand-heading"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open ? (
        <div className="absolute inset-x-0 top-full z-40 max-h-[calc(100vh-120px)] overflow-y-auto border-t border-brand-border bg-white shadow-xl">
          <nav className="px-4 py-4" aria-label="Mobile navigation">
            <ul className="space-y-1">
              <li>
                <Link href="/" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-semibold text-brand-heading hover:bg-brand-alt">Home</Link>
              </li>
              <li>
                <Link href="/services" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-semibold text-brand-heading hover:bg-brand-alt">All Services</Link>
              </li>
              <li>
                <Link href="/pricing" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-semibold text-brand-heading hover:bg-brand-alt">Pricing & Packages</Link>
              </li>
              {categories.map((category) => {
                const isOpen = expanded === category.slug;
                return (
                  <li key={category.slug}>
                    <button
                      type="button"
                      onClick={() => setExpanded(isOpen ? null : category.slug)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 font-semibold text-brand-heading hover:bg-brand-alt"
                      aria-expanded={isOpen}
                    >
                      {category.name}
                      <ChevronDown className={cn("h-4 w-4 transition", isOpen && "rotate-180")} />
                    </button>
                    {isOpen ? (
                      <ul className="ml-3 mt-1 space-y-1 border-l border-brand-border pl-3">
                        <li>
                          <Link href={`/services#${category.slug}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-brand-secondary hover:bg-brand-alt">View category</Link>
                        </li>
                        {category.services.map((service) => (
                          <li key={service.slug}>
                            <Link href={`/services/${service.slug}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-brand-text hover:bg-brand-alt">
                              {service.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
              <li>
                <Link href="/portfolio" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-semibold text-brand-heading hover:bg-brand-alt">Our Work</Link>
              </li>
              <li>
                <Link href="/case-studies" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-semibold text-brand-heading hover:bg-brand-alt">Case Studies</Link>
              </li>
              <li>
                <Link href="/about" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-semibold text-brand-heading hover:bg-brand-alt">Company</Link>
              </li>
              <li>
                <Link href="/blog" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-semibold text-brand-heading hover:bg-brand-alt">Resources</Link>
              </li>
              <li>
                <Link href="/faqs" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-semibold text-brand-heading hover:bg-brand-alt">FAQs</Link>
              </li>
              <li>
                <Link href="/contact" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-semibold text-brand-heading hover:bg-brand-alt">Contact Us</Link>
              </li>
            </ul>

            <div className="mt-4 grid gap-2 border-t border-brand-border pt-4 text-sm">
              {phone ? (
                <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-2 rounded-lg px-3 py-2 text-brand-text hover:bg-brand-alt">
                  <Phone className="h-4 w-4 text-brand-primary" /> {phone}
                </a>
              ) : null}
              {email ? (
                <a href={`mailto:${email}`} className="flex items-center gap-2 rounded-lg px-3 py-2 text-brand-text hover:bg-brand-alt">
                  <Mail className="h-4 w-4 text-brand-primary" /> {email}
                </a>
              ) : null}
              {waLink ? (
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg px-3 py-2 text-brand-text hover:bg-brand-alt">
                  <MessageCircle className="h-4 w-4 text-brand-primary" /> WhatsApp
                </a>
              ) : null}
            </div>

            <div className="mt-4 grid gap-2">
              <Link href={ctas.consultation} onClick={() => setOpen(false)} className="rounded-lg bg-brand-primary px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-primary-hover">Get Free Consultation</Link>
              <Link href={ctas.audit} onClick={() => setOpen(false)} className="rounded-lg border border-brand-border px-4 py-2.5 text-center text-sm font-semibold text-brand-heading hover:bg-brand-alt">Free Website Audit</Link>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
