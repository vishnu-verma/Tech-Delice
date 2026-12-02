import type { Metadata } from "next";
import { getActiveOffers, getPackagesWithPrices, getSettings } from "@/lib/data";
import { formatDate, formatINR } from "@/lib/utils";
import { ButtonLink, Card, Container, PageHero, SectionHeading } from "@/components/site-ui";
import { OfferCountdown } from "@/components/offer-countdown";
import { packageFeatures } from "@/lib/data";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing & Packages",
  description: "Transparent pricing and packages for Tech Delice website, SEO, marketing and design services.",
};

export default async function PricingPage() {
  const [packages, offers, settings] = await Promise.all([getPackagesWithPrices(), getActiveOffers(), getSettings()]);
  const grouped = packages.reduce<Record<string, typeof packages>>((acc, pkg) => {
    const key = pkg.service?.name ?? "General";
    acc[key] = acc[key] ?? [];
    acc[key].push(pkg);
    return acc;
  }, {});

  return (
    <>
      <PageHero eyebrow="Pricing & Packages" title="Transparent pricing for predictable growth" description="Compare packages, check active offers and request a custom quote for your exact scope.">
        <ButtonLink href={settings.ctas?.quote || "/contact?intent=quote"} className="bg-white px-6 py-3 text-base text-brand-heading hover:bg-brand-alt">Request Custom Quote</ButtonLink>
        <ButtonLink href="/contact" variant="outline" className="border-white/40 px-6 py-3 text-base text-white hover:bg-white/10">Talk to Sales</ButtonLink>
      </PageHero>

      {offers.length > 0 ? (
        <section className="bg-brand-dark py-10 text-white">
          <Container>
            <div className="grid gap-4 lg:grid-cols-2">
              {offers.slice(0, 2).map((offer) => (
                <Card key={offer.id} className="bg-white/10 p-5 text-white backdrop-blur">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-highlight">{offer.type === "percentage" ? `${Number(offer.value)}% off` : `${formatINR(offer.value)} off`}</p>
                  <h3 className="mt-1 font-heading text-xl font-bold">{offer.bannerTitle || offer.name}</h3>
                  {offer.bannerDescription ? <p className="mt-1 text-sm text-white/70">{offer.bannerDescription}</p> : null}
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    {offer.showCountdown ? <OfferCountdown endDate={offer.endDate.toISOString()} /> : <p className="text-sm text-white/70">Valid till {formatDate(offer.endDate)}</p>}
                    <ButtonLink href={`/contact?intent=offer&offerId=${offer.id}`} className="bg-white px-4 py-2 text-sm text-brand-heading hover:bg-brand-alt">Claim Offer</ButtonLink>
                  </div>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <section className="py-16">
        <Container className="space-y-14">
          {Object.keys(grouped).length === 0 ? (
            <Card className="mx-auto max-w-3xl p-10 text-center">
              <h2 className="font-heading text-2xl font-bold text-brand-heading">Packages are being finalized</h2>
              <p className="mt-3 text-brand-secondary">Contact our team for current pricing and a custom proposal.</p>
              <ButtonLink href={settings.ctas?.quote || "/contact?intent=quote"} className="mt-6">Request a Quote</ButtonLink>
            </Card>
          ) : (
            Object.entries(grouped).map(([serviceName, servicePackages]) => (
              <div key={serviceName}>
                <SectionHeading eyebrow="Service" title={serviceName} align="left" />
                <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {servicePackages.map((pkg) => {
                    const features = packageFeatures(pkg).slice(0, 6);
                    return (
                      <Card key={pkg.id} className={`flex flex-col p-6 ${pkg.isPopular ? "border-brand-primary ring-2 ring-brand-primary/20" : ""}`}>
                        {pkg.isPopular ? <span className="mb-3 inline-flex w-fit rounded-full bg-brand-primary px-3 py-1 text-xs font-bold text-white">Most Popular</span> : pkg.badge ? <span className="mb-3 inline-flex w-fit rounded-full bg-brand-navy px-3 py-1 text-xs font-bold text-white">{pkg.badge}</span> : null}
                        <h3 className="font-heading text-xl font-bold text-brand-heading">{pkg.name}</h3>
                        {pkg.description ? <p className="mt-2 line-clamp-2 text-sm text-brand-secondary">{pkg.description}</p> : null}
                        <div className="mt-4">
                          {pkg.discountPercent > 0 ? <p className="text-sm text-brand-secondary line-through">{formatINR(pkg.originalPriceNumber)}</p> : null}
                          <p className="text-3xl font-extrabold text-brand-heading">
                            {pkg.customQuote ? "Custom" : formatINR(pkg.finalPrice)}
                            {!pkg.customQuote && pkg.billingCycle && pkg.billingCycle !== "one_time" ? <span className="text-sm font-medium text-brand-secondary">/{pkg.billingCycle.replace(/_/g, " ")}</span> : null}
                          </p>
                          {pkg.discountPercent > 0 ? <p className="mt-1 text-sm font-semibold text-green-600">Save {pkg.discountPercent}%{pkg.activeOffer ? ` · ${pkg.activeOffer.name}` : ""}</p> : null}
                        </div>
                        {pkg.duration || pkg.deliveryTimeline ? <p className="mt-2 text-xs text-brand-secondary">{pkg.duration ? `Duration: ${pkg.duration}` : ""}{pkg.duration && pkg.deliveryTimeline ? " · " : ""}{pkg.deliveryTimeline ? `Delivery: ${pkg.deliveryTimeline}` : ""}</p> : null}
                        <ul className="mt-5 flex-1 space-y-2 text-sm text-brand-secondary">
                          {features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />{feature}</li>
                          ))}
                        </ul>
                        <div className="mt-6 grid gap-2">
                          <ButtonLink href={`/contact?packageId=${pkg.id}&intent=quote`} className="w-full">{pkg.customQuote ? "Request Quote" : "Get Started"}</ButtonLink>
                          <ButtonLink href="/contact?intent=quote" variant="outline" className="w-full">Request Custom Quote</ButtonLink>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </Container>
      </section>
    </>
  );
}
