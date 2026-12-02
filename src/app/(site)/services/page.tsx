import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getServiceCategories, getSettings } from "@/lib/data";
import { ButtonLink, Card, Container, SectionHeading } from "@/components/site-ui";

export const metadata: Metadata = {
  title: "Digital Services",
  description: "Explore Tech Delice website development, SEO, digital marketing, social media, e-commerce and branding services.",
};

export default async function ServicesPage() {
  const [categories, settings] = await Promise.all([getServiceCategories(), getSettings()]);

  return (
    <>
      <section className="bg-brand-gradient py-16 text-white">
        <Container className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-highlight">Our Services</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Digital growth services for modern businesses</h1>
          <p className="mx-auto mt-4 max-w-3xl text-white/75">From high-performance websites to SEO, advertising and branding — choose a service or talk to our team for a custom plan.</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={settings.ctas?.consultation || "/contact"} className="bg-white px-6 py-3 text-base text-brand-heading hover:bg-brand-alt">Get Free Consultation</ButtonLink>
            <ButtonLink href={settings.ctas?.audit || "/website-audit"} variant="outline" className="border-white/40 px-6 py-3 text-base text-white hover:bg-white/10">Free Website Audit</ButtonLink>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="space-y-16">
          {categories.map((category) => (
            <div key={category.id} id={category.slug} className="scroll-mt-28">
              <div className="max-w-3xl">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-primary">Service Category</p>
                <h2 className="mt-2 text-3xl font-extrabold text-brand-heading">{category.name}</h2>
                {category.description ? <p className="mt-3 text-brand-secondary">{category.description}</p> : null}
              </div>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {category.services.map((service) => (
                  <Card key={service.id} className="flex flex-col p-6 transition hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-lg">
                    <h3 className="font-heading text-lg font-bold text-brand-heading">{service.name}</h3>
                    {service.shortDescription ? <p className="mt-2 line-clamp-3 text-sm text-brand-secondary">{service.shortDescription}</p> : null}
                    <Link href={`/services/${service.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:underline">
                      Learn More <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-brand-alt/50 py-14">
        <Container className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-heading text-2xl font-bold text-brand-heading">Not sure which service you need?</h2>
            <p className="mt-1 text-brand-secondary">Tell us your goal and we will recommend the right solution.</p>
          </div>
          <ButtonLink href={settings.ctas?.experts || "/contact?intent=experts"} variant="secondary">Talk to Our Experts</ButtonLink>
        </Container>
      </section>
    </>
  );
}
