import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { getEnquiryOptions, getSettings } from "@/lib/data";
import { ButtonLink, Card, Container, PageHero } from "@/components/site-ui";
import { ContactEnquiry } from "@/components/contact-enquiry";
import { AppointmentForm } from "@/components/appointment-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Tech Delice for a free consultation, quote or website audit.",
};

export default async function ContactPage() {
  const [settings, options] = await Promise.all([getSettings(), getEnquiryOptions()]);
  const waNumber = settings.whatsapp?.replace(/\D/g, "");

  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's talk about your next project" description="Share your requirement and our team will respond with the right next step." />
      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-5">
            <Card className="p-6">
              <h2 className="font-heading text-lg font-bold text-brand-heading">Get in touch</h2>
              <ul className="mt-4 space-y-3 text-sm text-brand-secondary">
                {settings.phone ? <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-brand-primary" /><a href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`} className="hover:text-brand-primary">{settings.phone}</a></li> : null}
                {settings.email ? <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-brand-primary" /><a href={`mailto:${settings.email}`} className="hover:text-brand-primary">{settings.email}</a></li> : null}
                {settings.address ? <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-brand-primary" /><span>{settings.address}</span></li> : null}
              </ul>
              {waNumber ? (
                <a href={`https://wa.me/${waNumber}`} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90">
                  Chat on WhatsApp
                </a>
              ) : null}
            </Card>
            <Card className="bg-brand-gradient p-6 text-white">
              <h3 className="font-heading text-lg font-bold">Need a faster answer?</h3>
              <p className="mt-2 text-sm text-white/75">Call or WhatsApp us during business hours for immediate assistance.</p>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card className="p-6 sm:p-8">
              <Suspense fallback={<div className="rounded-xl bg-brand-alt p-6 text-sm text-brand-secondary">Loading form…</div>}>
                <ContactEnquiry services={options.services} packages={options.packages} title="Send us an enquiry" description="Tell us what you need and we will get back to you." />
              </Suspense>
            </Card>
          </div>
        </Container>
      </section>

      <section className="bg-brand-alt/50 py-16">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-bold text-brand-heading">Book a free consultation</h2>
            <p className="mt-3 text-brand-secondary">Choose a convenient slot and our team will confirm the meeting.</p>
            <ul className="mt-6 space-y-3 text-sm text-brand-secondary">
              <li className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-brand-primary" /> Discovery call to understand your goals</li>
              <li className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-brand-primary" /> Service recommendation and next steps</li>
              <li className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-brand-primary" /> No obligation proposal or quote</li>
            </ul>
          </div>
          <Card className="p-6 sm:p-8">
            <AppointmentForm services={options.services} />
          </Card>
        </Container>
      </section>
    </>
  );
}
