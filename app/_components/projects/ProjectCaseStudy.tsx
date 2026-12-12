"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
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
        "flex h-10 items-center gap-1.5 rounded-full border border-neutral-700 px-4 text-sm font-medium text-neutral-200 transition-colors hover:border-primaryColor hover:bg-primaryColor hover:text-black";

    return (
        <article
            className={`w-full rounded-2xl border bg-neutral-900/60 p-6 transition-colors duration-300 md:p-8 ${
                open ? "border-neutral-700" : "border-neutral-800 hover:border-neutral-700"
            }`}
        >
            {/* Header */}
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                    {project.role && (
                        <p className="text-xs font-medium uppercase tracking-[0.18em] text-primaryColor">
                            {project.role}
                        </p>
                    )}
                    <Title className="mt-2 text-xl font-semibold tracking-tight text-white md:text-2xl">
                        {project.name}
                    </Title>
                    {project.description && (
                        <p className="mt-1.5 max-w-2xl text-neutral-400">{project.description}</p>
                    )}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                    {asPageTitle ? (
                        projectUrl && (
                            <a href={projectUrl} target="_blank" rel="noreferrer" className={buttonClass}>
                                {project.live_url ? "Visit Site" : "View Source"}
                                <ArrowUpRight className="h-4 w-4" />
                            </a>
                        )
                    ) : (
                        <Link href={`/work/${project.slug}`} className={buttonClass}>
                            View Detail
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
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 text-neutral-300 transition-colors hover:border-neutral-500 hover:text-white"
                        >
                            <ChevronDown
                                className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                            />
                        </button>
                    )}
                </div>
            </div>

            {/* Tech stack */}
            {tech.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                    {tech.map((t) => (
                        <span
                            key={t}
                            className="flex items-center gap-1.5 rounded-full bg-neutral-800/80 px-3 py-1.5 text-xs text-neutral-300"
                        >
                            <TechIcon tech={t} />
                            {techLabel(t)}
                        </span>
                    ))}
                </div>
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
                            <div className="mt-6 grid gap-6 border-t border-neutral-800 pt-6 md:grid-cols-3 md:gap-10">
                                {sections.map(({ key, label }) => (
                                    <section key={key}>
                                        <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
                                            {label}
                                        </h3>
                                        <p className="mt-3 text-[15px] leading-relaxed text-neutral-300">
                                            {project[key]}
                                        </p>
                                    </section>
                                ))}
                            </div>
                        )}

                        {features.length > 0 && (
                            <ul className="mt-6 grid gap-x-10 gap-y-2.5 border-t border-neutral-800 pt-6 sm:grid-cols-2">
                                {features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-3 text-sm text-neutral-300">
                                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primaryColor" />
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
