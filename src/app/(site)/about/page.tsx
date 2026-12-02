import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, HeartHandshake, LineChart, ShieldCheck, Target, Users } from "lucide-react";
import { getSettings, getTeamMembers } from "@/lib/data";
import { ButtonLink, Card, Container, PageHero, SectionHeading } from "@/components/site-ui";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Tech Delice, our mission, vision and client-first approach to digital growth.",
};

const values = [
  { title: "Trust", description: "We build long-term relationships through honest communication and reliable delivery.", Icon: ShieldCheck },
  { title: "Performance", description: "Every strategy is measured against real business outcomes.", Icon: LineChart },
  { title: "Client First", description: "Your goals, brand and customers guide every decision.", Icon: Users },
  { title: "Excellence", description: "We hold a high standard for design, technology and execution.", Icon: BadgeCheck },
  { title: "Partnership", description: "We grow with you through ongoing support and optimization.", Icon: HeartHandshake },
  { title: "Clarity", description: "Transparent pricing, timelines and reporting.", Icon: Target },
];

export default async function AboutPage() {
  const [settings, team] = await Promise.all([getSettings(), getTeamMembers()]);

  return (
    <>
      <PageHero eyebrow="About Tech Delice" title="Built on Trust. Driven by Performance." description="We help businesses build credible digital presence and turn attention into measurable growth.">
        <ButtonLink href="/contact" className="bg-white px-6 py-3 text-base text-brand-heading hover:bg-brand-alt">Work With Us</ButtonLink>
        <ButtonLink href="/why-choose-us" variant="outline" className="border-white/40 px-6 py-3 text-base text-white hover:bg-white/10">Why Choose Us</ButtonLink>
      </PageHero>

      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Who We Are" title="A digital technology and marketing partner" align="left" />
            <p className="mt-5 text-brand-secondary leading-7">
              Tech Delice works with businesses that want more than a website — they want a digital engine that generates trust, traffic and qualified enquiries. Our team combines strategy, design, development and marketing to deliver complete solutions.
            </p>
            <p className="mt-4 text-brand-secondary leading-7">
              From startups to established companies, we tailor our approach to each client's market, audience and goals. The result is practical, performance-focused work that supports sustainable growth.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="bg-brand-gradient p-6 text-white">
              <Target className="h-8 w-8 text-brand-highlight" />
              <h3 className="mt-4 font-heading text-lg font-bold">Our Vision</h3>
              <p className="mt-2 text-sm text-white/75">To be the most trusted digital growth partner for ambitious businesses.</p>
            </Card>
            <Card className="p-6">
              <HeartHandshake className="h-8 w-8 text-brand-primary" />
              <h3 className="mt-4 font-heading text-lg font-bold text-brand-heading">Our Mission</h3>
              <p className="mt-2 text-sm text-brand-secondary">Deliver measurable results through strategy, creativity and reliable execution.</p>
            </Card>
          </div>
        </Container>
      </section>

      <section className="bg-brand-alt/50 py-16">
        <Container>
          <SectionHeading eyebrow="Our Values" title="What guides our work" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ title, description, Icon }) => (
              <Card key={title} className="p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-highlight text-brand-primary"><Icon className="h-5 w-5" /></div>
                <h3 className="mt-4 font-heading font-bold text-brand-heading">{title}</h3>
                <p className="mt-2 text-sm text-brand-secondary">{description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {team.length > 0 ? (
        <section className="py-16">
          <Container>
            <SectionHeading eyebrow="Our Team" title="Meet the people behind Tech Delice" />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {team.slice(0, 4).map((member) => (
                <Card key={member.id} className="p-6 text-center">
                  {member.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={member.image} alt={member.name} className="mx-auto h-20 w-20 rounded-full object-cover" />
                  ) : (
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-gradient text-2xl font-bold text-white">{member.name.slice(0, 1)}</div>
                  )}
                  <h3 className="mt-4 font-heading font-bold text-brand-heading">{member.name}</h3>
                  <p className="text-sm text-brand-primary">{member.role}</p>
                  {member.bio ? <p className="mt-2 line-clamp-3 text-sm text-brand-secondary">{member.bio}</p> : null}
                </Card>
              ))}
            </div>
            <div className="mt-10 text-center"><ButtonLink href="/team" variant="secondary">Meet the Full Team</ButtonLink></div>
          </Container>
        </section>
      ) : null}

      <section className="bg-brand-dark py-14 text-white">
        <Container className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-heading text-2xl font-bold">Want to work with Tech Delice?</h2>
            <p className="mt-2 text-white/70">Let's discuss your project and growth goals.</p>
          </div>
          <ButtonLink href={settings.ctas?.consultation || "/contact"} className="bg-white px-6 py-3 text-base text-brand-heading hover:bg-brand-alt">Get Free Consultation</ButtonLink>
        </Container>
      </section>
    </>
  );
}
