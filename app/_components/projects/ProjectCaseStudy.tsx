"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "@/app/_components/ui/icons";
import { Project, techLabel } from "@/app/_lib/project";
import { TechIcon } from "@/app/_lib/tech-icons";

type Props = {
    project: Project;
    // Render the title as the page heading (detail page) instead of h2.
    asPageTitle?: boolean;
    // Start expanded (used on the detail page).
    defaultOpen?: boolean;
};

const SECTIONS = [
    { key: "problem", label: "Problem" },
    { key: "approach", label: "Approach" },
    { key: "outcome", label: "Outcome" },
] as const;

function ProjectCaseStudy({ project, asPageTitle, defaultOpen = false }: Props) {
    const [open, setOpen] = useState(defaultOpen);
    const detailsId = useId();

    const Title = asPageTitle ? "h1" : "h2";
    const sections = SECTIONS.filter((s) => project[s.key]);
    const features = project.features ?? [];
    const tech = project.tech ?? [];
    const hasDetails = sections.length > 0 || features.length > 0;
    // On the detail page, link out to the project itself: the live site, or the source code.
    const projectUrl = project.live_url || project.github_url;
    const buttonClass =
        "nb-btn nb-btn-primary h-10 w-10 gap-1.5 px-0 py-0 text-sm sm:w-auto sm:px-4";

    return (
        <article
            className={`nb-card nb-lift w-full bg-nb-paper p-6 md:p-8 ${open ? "shadow-nb-lg" : ""}`}
        >
            {/* Header: badge + actions on top, title and description below */}
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 pt-1">
                    {project.role && (
                        <p className="nb-badge max-w-full text-[11px] uppercase tracking-wide sm:text-xs sm:tracking-wider">
                            {project.role}
                        </p>
                    )}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                    {asPageTitle ? (
                        projectUrl && (
                            <a href={projectUrl} target="_blank" rel="noreferrer" className={buttonClass}>
                                <span className="sr-only sm:not-sr-only">{project.live_url ? "Visit Site" : "View Source"}</span>
                                <ArrowUpRight className="h-4 w-4" />
                            </a>
                        )
                    ) : (
                        <Link href={`/work/${project.slug}`} className={buttonClass}>
                            <span className="sr-only sm:not-sr-only">View Detail</span>
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    )}
                    {hasDetails && (
                        <button
                            type="button"
                            onClick={() => setOpen((v) => !v)}
                            aria-expanded={open}
                            aria-controls={detailsId}
                            aria-label={open ? "Hide project details" : "Show project details"}
                            className="nb-icon-btn hover:bg-nb-lime"
                        >
                            <ChevronDown
                                className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                            />
                        </button>
                    )}
                </div>
            </div>

            <Title className="nb-display mt-4 text-2xl md:text-4xl">
                {project.name}
            </Title>
            {project.description && (
                <p className="mt-2 max-w-2xl font-medium text-nb-ink/80">{project.description}</p>
            )}

            {/* Tech stack */}
            {tech.length > 0 && (
                <ul className="mt-6 grid grid-cols-4 gap-x-2 gap-y-4 sm:flex sm:flex-wrap sm:gap-x-5" aria-label="Tech stack">
                    {tech.map((t) => (
                        <li key={t} className="flex flex-col items-center gap-2">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2.5 border-nb-ink bg-nb-paper text-nb-ink transition-transform duration-300 group-hover:-translate-y-0.5">
                                <TechIcon tech={t} size={20} />
                            </span>
                            <span className="text-center text-[11px] font-semibold leading-tight text-nb-ink/80">{techLabel(t)}</span>
                        </li>
                    ))}
                </ul>
            )}

            {/* Expandable details */}
            {hasDetails && (
                <div
                    id={detailsId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                    <div className="overflow-hidden" inert={!open ? ("" as unknown as boolean) : undefined}>
                        {sections.length > 0 && (
                            <div className="mt-6 grid gap-6 border-t-3 border-dashed border-nb-ink pt-6 md:grid-cols-3 md:gap-10">
                                {sections.map(({ key, label }) => (
                                    <section key={key}>
                                        <h3 className="font-display text-base font-bold uppercase tracking-wider text-nb-green">
                                            {label}
                                        </h3>
                                        <p className="mt-3 text-[15px] leading-relaxed text-nb-ink/90">
                                            {project[key]}
                                        </p>
                                    </section>
                                ))}
                            </div>
                        )}

                        {features.length > 0 && (
                            <ul className="mt-6 grid gap-x-10 gap-y-2.5 border-t-3 border-dashed border-nb-ink pt-6 sm:grid-cols-2">
                                {features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-3 text-sm font-medium text-nb-ink">
                                        <span className="mt-[5px] h-2.5 w-2.5 shrink-0 rounded-full border-2 border-nb-ink bg-nb-primary" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            )}
        </article>
    );
}

export default ProjectCaseStudy;
