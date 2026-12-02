import type { Metadata } from "next";
import { getTeamMembers, getSettings } from "@/lib/data";
import { ButtonLink, Card, Container, PageHero } from "@/components/site-ui";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the Tech Delice team behind our websites, SEO, marketing and technology solutions.",
};

export default async function TeamPage() {
  const [team, settings] = await Promise.all([getTeamMembers(), getSettings()]);

  return (
    <>
      <PageHero eyebrow="Our Team" title="The people behind your digital growth" description="A focused team of strategists, designers, developers and marketers." />
      <section className="py-16">
        <Container>
          {team.length === 0 ? (
            <Card className="mx-auto max-w-2xl p-10 text-center">
              <h2 className="font-heading text-2xl font-bold text-brand-heading">Team profiles coming soon</h2>
              <p className="mt-3 text-brand-secondary">We are updating our team page with verified profiles.</p>
            </Card>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((member) => (
                <Card key={member.id} className="p-6 text-center">
                  {member.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={member.image} alt={member.name} className="mx-auto h-24 w-24 rounded-full object-cover" />
                  ) : (
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-brand-gradient text-3xl font-bold text-white">{member.name.slice(0, 1)}</div>
                  )}
                  <h2 className="mt-4 font-heading text-xl font-bold text-brand-heading">{member.name}</h2>
                  <p className="text-sm font-semibold text-brand-primary">{member.role}</p>
                  {member.bio ? <p className="mt-3 text-sm text-brand-secondary">{member.bio}</p> : null}
                  {member.linkedin ? <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-brand-primary hover:underline">LinkedIn</a> : null}
                </Card>
              ))}
            </div>
          )}
          <div className="mt-12 text-center">
            <ButtonLink href={settings.ctas?.consultation || "/contact"} variant="secondary">Talk to Our Team</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
