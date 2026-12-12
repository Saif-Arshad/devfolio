"use client"

import ProjectCaseStudy from '@/app/_components/projects/ProjectCaseStudy';
import { Project } from '@/app/_lib/project';
import React, { useEffect, useState } from 'react'

const PAGE_SIZE = 6;

function Projects({ projects }: { projects: Project[] }) {
    // All projects arrive pre-fetched from the server cache; reveal them in batches while scrolling.
    const [visible, setVisible] = useState(PAGE_SIZE);

    const stats = [
        { label: "Projects", value: projects.length },
        { label: "Live sites", value: projects.filter((p) => p.live_url).length },
        { label: "Open source", value: projects.filter((p) => p.github_url).length },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const reachedBottom =
                window.innerHeight + window.scrollY >= document.body.offsetHeight - 600;
            if (reachedBottom) {
                setVisible((prev) => Math.min(prev + PAGE_SIZE, projects.length));
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [projects.length]);

    return (
        <div className="flex flex-wrap h-full w-full z-20">
            <div className="w-full min-h-[75vh] lg:py-10 py-5 lg:px-10 px-4 flex flex-col">
                <header className="border-b border-neutral-800 pb-10">
                    <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-primaryColor">
                        <span className="h-px w-8 bg-primaryColor" />
                        Portfolio
                    </p>
                    <div className="mt-5 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-2xl">
                            <h1 className="text-4xl font-semibold tracking-tight text-white lg:text-6xl">
                                Things I&apos;ve built
                            </h1>
                            <p className="mt-4 text-lg leading-relaxed text-neutral-400">
                                Client stores, SaaS products and side projects. Open any card to see the
                                problem behind it, how I built it and how it turned out.
                            </p>
                        </div>
                        <dl className="flex gap-10">
                            {stats.map(({ label, value }) => (
                                <div key={label}>
                                    <dt className="text-xs uppercase tracking-[0.15em] text-neutral-500">{label}</dt>
                                    <dd className="mt-1 text-3xl font-semibold text-white">{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </header>

                <div className="mt-10 flex w-full flex-col gap-5">
                    {projects.length === 0 && (
                        <p className="text-center text-neutral-400">No projects published yet.</p>
                    )}
                    {projects.slice(0, visible).map((project) => (
                        <ProjectCaseStudy key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Projects
