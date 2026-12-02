"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type PortfolioItem = {
  id: string;
  title: string;
  slug: string;
  category: string;
  description?: string | null;
  image?: string | null;
  projectUrl?: string | null;
  results?: string | null;
  isFeatured: boolean;
};

const labels: Record<string, string> = {
  all: "All",
  websites: "Websites",
  ecommerce: "E-commerce",
  seo: "SEO",
  "social-media": "Social Media",
  branding: "Branding",
};

export function PortfolioFilter({ projects, categories }: { projects: PortfolioItem[]; categories: string[] }) {
  const [active, setActive] = useState("all");
  const filtered = useMemo(
    () => (active === "all" ? projects : projects.filter((project) => project.category === active)),
    [active, projects],
  );

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition",
              active === category ? "border-brand-primary bg-brand-primary text-white" : "border-brand-border bg-white text-brand-heading hover:border-brand-primary hover:text-brand-primary",
            )}
          >
            {labels[category] ?? category}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 text-center text-brand-secondary">No projects found in this category yet.</p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article key={project.id} className="group overflow-hidden rounded-2xl border border-brand-border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="relative aspect-[4/3] bg-brand-alt">
                {project.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={project.image} alt={project.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                ) : (
                  <div className="flex h-full items-center justify-center bg-brand-gradient text-4xl font-extrabold text-white/30">{project.title.slice(0, 1)}</div>
                )}
                {project.isFeatured ? <span className="absolute left-3 top-3 rounded-full bg-brand-primary px-3 py-1 text-xs font-bold text-white">Featured</span> : null}
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary">{labels[project.category] ?? project.category}</p>
                <h3 className="mt-2 font-heading text-lg font-bold text-brand-heading">{project.title}</h3>
                {project.description ? <p className="mt-2 line-clamp-2 text-sm text-brand-secondary">{project.description}</p> : null}
                <div className="mt-4 flex items-center gap-4">
                  {project.projectUrl ? (
                    <a href={project.projectUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:underline">
                      Visit <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : null}
                  <Link href="/contact?intent=quote" className="text-sm font-semibold text-brand-heading hover:text-brand-primary">Request similar</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
