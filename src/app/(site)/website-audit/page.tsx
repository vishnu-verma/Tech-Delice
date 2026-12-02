import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckCircle2, Gauge, Search, Smartphone, Zap } from "lucide-react";
import { getEnquiryOptions, getSettings } from "@/lib/data";
import { ButtonLink, Card, Container, PageHero } from "@/components/site-ui";
import { ContactEnquiry } from "@/components/contact-enquiry";

export const metadata: Metadata = {
  title: "Free Website Audit",
  description: "Request a free website audit from Tech Delice and identify growth opportunities.",
};

const checks = [
  { title: "Technical SEO", description: "Indexing, crawlability, speed and site structure.", Icon: Search },
  { title: "Mobile Experience", description: "Responsive design, usability and Core Web Vitals.", Icon: Smartphone },
  { title: "Conversion Readiness", description: "CTAs, forms, trust signals and lead flow.", Icon: Gauge },
  { title: "Performance", description: "Page speed, assets and technical bottlenecks.", Icon: Zap },
];

export default async function WebsiteAuditPage() {
  const [options, settings] = await Promise.all([getEnquiryOptions(), getSettings()]);

  return (
    <>
      <PageHero eyebrow="Free Website Audit" title="Find out what is holding your website back" description="Share your website URL and we will review the key areas that affect visibility, speed and conversions." />
      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-5">
            <h2 className="font-heading text-2xl font-bold text-brand-heading">What we check</h2>
            <div className="grid gap-4">
              {checks.map(({ title, description, Icon }) => (
                <Card key={title} className="flex items-start gap-4 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-highlight text-brand-primary"><Icon className="h-5 w-5" /></div>
                  <div>
                    <h3 className="font-heading font-bold text-brand-heading">{title}</h3>
                    <p className="mt-1 text-sm text-brand-secondary">{description}</p>
                  </div>
                </Card>
              ))}
            </div>
            <Card className="bg-brand-alt p-6">
              <h3 className="font-heading font-bold text-brand-heading">What happens next</h3>
              <ul className="mt-3 space-y-2 text-sm text-brand-secondary">
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-brand-primary" /> We review your website and requirements.</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-brand-primary" /> We share practical recommendations.</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-brand-primary" /> We suggest the right service or package.</li>
              </ul>
            </Card>
          </div>
          <div className="lg:col-span-2">
            <Card className="p-6 sm:p-8">
              <Suspense fallback={<div className="rounded-xl bg-brand-alt p-6 text-sm text-brand-secondary">Loading form…</div>}>
                <ContactEnquiry
                  services={options.services}
                  packages={options.packages}
                  title="Request your free audit"
                  description="Enter your website URL and the main goal for the audit."
                />
              </Suspense>
            </Card>
          </div>
        </Container>
      </section>
      <section className="bg-brand-alt/50 py-12">
        <Container className="text-center">
          <p className="text-brand-secondary">Prefer to talk first?</p>
          <ButtonLink href={settings.ctas?.experts || "/contact?intent=experts"} variant="secondary" className="mt-4">Talk to Our Experts</ButtonLink>
        </Container>
      </section>
    </>
  );
}
