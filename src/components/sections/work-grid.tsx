"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, GitBranch } from "lucide-react";

import { FilterBar } from "@/components/ui/filter-bar";
import { SectionHeader } from "@/components/ui/section";
import { BUILDING, type BuildingItem } from "@/data/building";
import { PROJECTS, type Project } from "@/data/projects";

type Filter = "all" | "case-studies" | "products";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: `All (${PROJECTS.length + BUILDING.length})` },
  { value: "case-studies", label: "Case studies" },
  { value: "products", label: "Products and lab" },
];

/** Top-edge colours, cycled in list order. */
const PROJECT_EDGES = [
  "border-t-pillar-blue",
  "border-t-pillar-cyan",
  "border-t-pillar-violet",
  "border-t-pillar-orange",
];
const BUILDING_EDGES = ["border-t-pillar-green", "border-t-pillar-amber"];

const LINK =
  "inline-flex items-center gap-1.5 rounded py-2.5 text-sm font-bold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded bg-surface-2 px-2.5 py-0.5 font-mono text-xs text-foreground-2"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

/**
 * The featured project spans the grid and adds its approach; the rest lead
 * with context and outcome and leave the method to their case-study page.
 */
function ProjectCard({ project, edge }: { project: Project; edge: string }) {
  const { featured } = project;
  const detail = [
    ["Context", project.context],
    ...(featured ? [["Approach", project.approach]] : []),
    ["Outcome", project.outcome],
  ];

  return (
    <article
      className={`card card-lift flex flex-col border-t-4 p-6 ${edge} ${
        featured ? "sm:p-8 md:col-span-2 lg:col-span-3" : ""
      }`}
    >
      <p className="font-mono text-xs font-semibold text-muted">
        {featured && "Featured · "}
        {project.category}
      </p>
      <h3
        className={`mt-2 font-bold leading-snug tracking-[-0.02em] text-foreground ${
          featured ? "text-2xl sm:text-3xl" : "text-xl"
        }`}
      >
        {project.title}
      </h3>
      <dl
        className={`mt-4 grid gap-4 text-sm leading-relaxed ${
          featured ? "lg:grid-cols-3 lg:gap-8" : ""
        }`}
      >
        {detail.map(([term, value]) => (
          <div key={term}>
            <dt className="font-bold text-foreground">{term}</dt>
            <dd className="mt-1 text-foreground-2">{value}</dd>
          </div>
        ))}
      </dl>
      <Tags tags={project.tags} />
      <div className="mt-auto flex flex-wrap gap-x-6 pt-4">
        <Link href={`/work/${project.slug}`} className={`${LINK} text-accent`}>
          Read case study
          <span className="sr-only">: {project.title}</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${LINK} text-foreground-2`}
          >
            <GitBranch className="size-4" aria-hidden="true" />
            Repository
            <span className="sr-only">for {project.title}</span>
          </a>
        )}
      </div>
    </article>
  );
}

function BuildingCard({ item, edge }: { item: BuildingItem; edge: string }) {
  return (
    <article className={`card card-lift flex flex-col border-t-4 p-6 ${edge}`}>
      <p className="font-mono text-xs font-semibold text-muted">Also building</p>
      <h3 className="mt-2 text-xl font-bold leading-snug tracking-[-0.02em] text-foreground">
        {item.name}
      </h3>
      <p className="mt-4 text-sm leading-relaxed text-foreground-2">
        {item.description}
      </p>
      <Tags tags={item.tags} />
      {item.url && (
        <div className="mt-auto pt-4">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${LINK} text-accent`}
          >
            Visit {item.name}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </article>
  );
}

export function WorkGrid() {
  const [filter, setFilter] = useState<Filter>("all");

  return (
    <>
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader
          eyebrow="Selected work"
          title="Case studies and products"
          titleId="work-heading"
          description="Applied security engineering across identity, cloud, network, and governance. Method and outcome, not exploit detail."
        />
        <FilterBar
          label="Filter work"
          options={FILTERS}
          value={filter}
          onChange={setFilter}
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filter !== "products" &&
          PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              edge={PROJECT_EDGES[index % PROJECT_EDGES.length]}
            />
          ))}
        {filter !== "case-studies" &&
          BUILDING.map((item, index) => (
            <BuildingCard
              key={item.name}
              item={item}
              edge={BUILDING_EDGES[Math.min(index, BUILDING_EDGES.length - 1)]}
            />
          ))}
      </div>
    </>
  );
}
