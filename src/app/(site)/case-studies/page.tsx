import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCaseStudies, getSettings } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { ButtonLink, Card, Container, PageHero } from "@/components/site-ui";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Client challenges, strategies and results from Tech Delice projects.",
};

export default async function CaseStudiesPage() {
  const [studies, settings] = await Promise.all([getCaseStudies(), getSettings()]);

  return (
    <>
      <PageHero eyebrow="Case Studies" title="Real challenges. Practical strategies. Verified results." description="Explore how Tech Delice helps businesses improve visibility, leads and conversions." />
      <section className="py-16">
        <Container>
          {studies.length === 0 ? (
            <Card className="mx-auto max-w-2xl p-10 text-center">
              <h2 className="font-heading text-2xl font-bold text-brand-heading">Case studies coming soon</h2>
              <p className="mt-3 text-brand-secondary">We publish verified client stories as projects complete.</p>
              <ButtonLink href={settings.ctas?.quote || "/contact?intent=quote"} className="mt-6">Request a Proposal</ButtonLink>
            </Card>
          ) : (
            <div className="grid gap-6 lg:grid-cols-2">
              {studies.map((study) => (
                <Card key={study.id} className="flex flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary">{study.industry || study.clientName || "Case Study"}</p>
                  <h2 className="mt-2 font-heading text-2xl font-bold text-brand-heading">{study.title}</h2>
                  {study.clientName ? <p className="mt-1 text-sm text-brand-secondary">Client: {study.clientName}</p> : null}
                  {study.challenge ? <p className="mt-4 text-sm text-brand-secondary"><span className="font-semibold text-brand-heading">Challenge:</span> {study.challenge}</p> : null}
                  {study.results ? <p className="mt-3 text-sm text-brand-secondary"><span className="font-semibold text-brand-heading">Results:</span> {study.results}</p> : null}
                  <div className="mt-5 flex items-center justify-between">
                    {study.publishedAt ? <span className="text-xs text-brand-secondary">{formatDate(study.publishedAt)}</span> : <span />}
                    <Link href={`/case-studies/${study.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:underline">Read more <ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
