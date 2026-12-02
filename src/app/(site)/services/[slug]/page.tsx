import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  getActiveOffers,
  getAllServices,
  getEnquiryOptions,
  getFaqs,
  getPricingNow,
  getServiceBySlug,
  getSettings,
  packageExcludedFeatures,
  packageFeatures,
  serviceBenefits,
  serviceFeatures,
  serviceScope,
  serviceTechnologies,
} from "@/lib/data";
import { pricePackage } from "@/lib/pricing";
import { formatINR } from "@/lib/utils";
import { ButtonLink, Card, Container } from "@/components/site-ui";
import { EnquiryForm } from "@/components/enquiry-form";
import { FaqAccordion } from "@/components/faq-accordion";
import { TestimonialSlider } from "@/components/testimonial-slider";

export async function generateStaticParams() {
  const services = await getAllServices();
  return services.length > 0
    ? services.map((service) => ({ slug: service.slug }))
    : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service" };
  return {
    title: service.metaTitle || service.name,
    description: service.metaDescription || service.shortDescription || undefined,
    alternates: service.canonicalUrl ? { canonical: service.canonicalUrl } : undefined,
    robots: service.noindex ? { index: false, follow: false } : undefined,
    openGraph: service.ogImage ? { images: [service.ogImage] } : undefined,
  };
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="font-heading text-lg font-bold text-brand-heading">{title}</h3>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-brand-secondary">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" /> {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "__placeholder__") notFound();
  const [service, settings, offers, options, serviceFaqs, allServices, pricingNow] = await Promise.all([
    getServiceBySlug(slug),
    getSettings(),
    getActiveOffers(),
    getEnquiryOptions(),
    getFaqs(),
    getAllServices(),
    getPricingNow(),
  ]);
  if (!service) notFound();

  const now = new Date(pricingNow);
  const pricedPackages = service.packages.map((pkg) => pricePackage(pkg, offers, now));
  const features = serviceFeatures(service);
  const benefits = serviceBenefits(service);
  const scope = serviceScope(service);
  const technologies = serviceTechnologies(service);
  const relatedServices = allServices.filter((item) => item.categoryId === service.categoryId && item.id !== service.id).slice(0, 4);
  const testimonials = service.testimonials.filter((item) => item.isApproved);
  const faqs = [...service.faqs, ...serviceFaqs.filter((faq) => !faq.serviceId)].slice(0, 10);

  return (
    <>
      <section className="bg-brand-gradient py-14 text-white">
        <Container>
          <nav className="text-sm text-white/70" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="hover:text-white">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{service.name}</span>
          </nav>
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-brand-highlight">{service.category.name}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl">{service.name}</h1>
          {service.shortDescription ? <p className="mt-4 max-w-3xl text-lg text-white/75">{service.shortDescription}</p> : null}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={`/contact?serviceId=${service.id}&intent=quote`} className="bg-white px-6 py-3 text-base text-brand-heading hover:bg-brand-alt">Request a Quote</ButtonLink>
            <ButtonLink href={settings.ctas?.audit || "/website-audit"} variant="outline" className="border-white/40 px-6 py-3 text-base text-white hover:bg-white/10">Get Free Audit</ButtonLink>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <Card className="p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-brand-heading">Service Overview</h2>
              <div className="prose-brand mt-4 whitespace-pre-line text-brand-secondary">{service.description || service.shortDescription || "Our team will share a detailed scope after understanding your requirements."}</div>
            </Card>

            <div className="grid gap-8 md:grid-cols-2">
              <ListSection title="Key Features" items={features} />
              <ListSection title="Benefits" items={benefits} />
              <ListSection title="Scope of Work" items={scope} />
              <ListSection title="Technologies & Tools" items={technologies} />
            </div>

            {pricedPackages.length > 0 ? (
              <div>
                <h2 className="font-heading text-2xl font-bold text-brand-heading">Packages & Pricing</h2>
                <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {pricedPackages.map((pkg) => {
                    const featuresList = packageFeatures(pkg).slice(0, 6);
                    const excluded = packageExcludedFeatures(pkg).slice(0, 3);
                    return (
                      <Card key={pkg.id} className={`flex flex-col p-6 ${pkg.isPopular ? "border-brand-primary ring-2 ring-brand-primary/20" : ""}`}>
                        {pkg.badge ? <span className="mb-3 inline-flex w-fit rounded-full bg-brand-highlight px-3 py-1 text-xs font-bold text-brand-primary">{pkg.badge}</span> : null}
                        <h3 className="font-heading text-lg font-bold text-brand-heading">{pkg.name}</h3>
                        <p className="mt-1 text-sm text-brand-secondary">{pkg.duration || pkg.billingCycle?.replace(/_/g, " ")}</p>
                        <div className="mt-4">
                          {pkg.discountPercent > 0 ? <p className="text-sm text-brand-secondary line-through">{formatINR(pkg.originalPriceNumber)}</p> : null}
                          <p className="text-2xl font-extrabold text-brand-heading">{pkg.customQuote ? "Custom Quote" : formatINR(pkg.finalPrice)}{!pkg.customQuote && pkg.billingCycle && pkg.billingCycle !== "one_time" ? <span className="text-xs font-medium text-brand-secondary">/{pkg.billingCycle.replace(/_/g, " ")}</span> : null}</p>
                          {pkg.discountPercent > 0 ? <p className="mt-1 text-xs font-semibold text-green-600">Save {pkg.discountPercent}%</p> : null}
                        </div>
                        <ul className="mt-4 flex-1 space-y-2 text-sm text-brand-secondary">
                          {featuresList.map((feature) => (
                            <li key={feature} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />{feature}</li>
                          ))}
                          {excluded.map((feature) => (
                            <li key={feature} className="flex items-start gap-2 text-brand-secondary/70"><span className="mt-0.5 h-4 w-4 shrink-0 text-center">—</span>{feature}</li>
                          ))}
                        </ul>
                        <ButtonLink href={`/contact?serviceId=${service.id}&packageId=${pkg.id}&intent=quote`} className="mt-6 w-full">{pkg.customQuote ? "Request Quote" : "Get Started"}</ButtonLink>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ) : (
              <Card className="p-6 text-center">
                <h2 className="font-heading text-xl font-bold text-brand-heading">Custom pricing available</h2>
                <p className="mt-2 text-sm text-brand-secondary">Share your requirements for a tailored quote.</p>
                <ButtonLink href={`/contact?serviceId=${service.id}&intent=quote`} className="mt-4">Request a Quote</ButtonLink>
              </Card>
            )}

            {faqs.length > 0 ? (
              <div>
                <h2 className="font-heading text-2xl font-bold text-brand-heading">FAQs</h2>
                <div className="mt-5"><FaqAccordion items={faqs.map((faq) => ({ question: faq.question, answer: faq.answer, category: faq.category }))} /></div>
              </div>
            ) : null}

            {relatedServices.length > 0 ? (
              <div>
                <h2 className="font-heading text-2xl font-bold text-brand-heading">Related Services</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {relatedServices.map((item) => (
                    <Link key={item.id} href={`/services/${item.slug}`} className="group rounded-xl border border-brand-border bg-white p-5 transition hover:border-brand-primary/40 hover:shadow">
                      <h3 className="font-heading font-bold text-brand-heading group-hover:text-brand-primary">{item.name}</h3>
                      {item.shortDescription ? <p className="mt-1 line-clamp-2 text-sm text-brand-secondary">{item.shortDescription}</p> : null}
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-primary">Learn more <ArrowRight className="h-4 w-4" /></span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <aside className="space-y-6">
            <Card className="sticky top-28 p-6">
              <EnquiryForm
                services={options.services}
                packages={options.packages}
                defaultServiceId={service.id}
                intent="service"
                ctaSource={`service:${service.slug}`}
                title={`Enquire about ${service.name}`}
                description="Get a callback or proposal for this service."
                compact
              />
            </Card>
            {testimonials.length > 0 ? (
              <Card className="p-6">
                <h3 className="font-heading text-lg font-bold text-brand-heading">Client feedback</h3>
                <div className="mt-4">
                  <TestimonialSlider items={testimonials.map((item) => ({ id: item.id, clientName: item.clientName, company: item.company, rating: item.rating, content: item.content }))} />
                </div>
              </Card>
            ) : null}
          </aside>
        </Container>
      </section>

      <section className="bg-brand-alt/50 py-14">
        <Container className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-heading text-2xl font-bold text-brand-heading">Ready to start this project?</h2>
            <p className="mt-1 text-brand-secondary">Book a free consultation with our team.</p>
          </div>
          <ButtonLink href={settings.ctas?.consultation || "/contact"} variant="secondary">Schedule Consultation</ButtonLink>
        </Container>
      </section>
    </>
  );
}
