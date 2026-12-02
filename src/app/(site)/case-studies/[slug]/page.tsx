import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCaseStudies, getCaseStudyBySlug, getSettings } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { ButtonLink, Card, Container } from "@/components/site-ui";

export async function generateStaticParams() {
  const studies = await getCaseStudies();
  return studies.length > 0
    ? studies.map((study) => ({ slug: study.slug }))
    : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);
  if (!study) return { title: "Case Study" };
  return { title: study.title, description: study.challenge ?? study.results ?? undefined };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "__placeholder__") notFound();
  const study = await getCaseStudyBySlug(slug);
  if (!study) notFound();
  const settings = await getSettings();

  return (
    <>
      <section className="bg-brand-gradient py-14 text-white">
        <Container>
          <nav className="text-sm text-white/70" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/case-studies" className="hover:text-white">Case Studies</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{study.title}</span>
          </nav>
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-brand-highlight">{study.industry || study.clientName || "Case Study"}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl">{study.title}</h1>
          {study.publishedAt ? <p className="mt-3 text-white/70">Published {formatDate(study.publishedAt)}</p> : null}
        </Container>
      </section>

      <section className="py-14">
        <Container className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {study.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={study.image} alt={study.title} className="w-full rounded-2xl border border-brand-border object-cover" />
            ) : null}
            <Card className="p-6">
              <h2 className="font-heading text-xl font-bold text-brand-heading">Challenge</h2>
              <p className="mt-3 whitespace-pre-line text-brand-secondary">{study.challenge || "Details available on request."}</p>
            </Card>
            <Card className="p-6">
              <h2 className="font-heading text-xl font-bold text-brand-heading">Strategy</h2>
              <p className="mt-3 whitespace-pre-line text-brand-secondary">{study.strategy || "Strategy details available on request."}</p>
            </Card>
            <Card className="p-6">
              <h2 className="font-heading text-xl font-bold text-brand-heading">Results</h2>
              <p className="mt-3 whitespace-pre-line text-brand-secondary">{study.results || "Results available on request."}</p>
            </Card>
          </div>
          <aside className="space-y-6">
            <Card className="p-6">
              <h3 className="font-heading text-lg font-bold text-brand-heading">Project snapshot</h3>
              <dl className="mt-4 space-y-3 text-sm">
                {study.clientName ? <div><dt className="font-semibold text-brand-heading">Client</dt><dd className="text-brand-secondary">{study.clientName}</dd></div> : null}
                {study.industry ? <div><dt className="font-semibold text-brand-heading">Industry</dt><dd className="text-brand-secondary">{study.industry}</dd></div> : null}
                {study.project ? <div><dt className="font-semibold text-brand-heading">Related project</dt><dd className="text-brand-secondary">{study.project.title}</dd></div> : null}
              </dl>
            </Card>
            <Card className="bg-brand-gradient p-6 text-white">
              <h3 className="font-heading text-lg font-bold">Want similar results?</h3>
              <p className="mt-2 text-sm text-white/75">Talk to our team about your goals.</p>
              <ButtonLink href={settings.ctas?.consultation || "/contact"} className="mt-4 w-full bg-white text-brand-heading hover:bg-brand-alt">Get Free Consultation</ButtonLink>
            </Card>
          </aside>
        </Container>
      </section>
    </>
  );
}
