"use client"

import ProjectCaseStudy from '@/app/_components/projects/ProjectCaseStudy';
import { Project } from '@/app/_lib/project';
import React, { useEffect, useState } from 'react'
import { Doodle } from '@/app/_components/neo/Doodles';
import { Reveal } from '@/app/_components/neo/Reveal';
import { Hl, Sticker } from '@/app/_components/neo/SectionHeading';

const STAT_BG = ['bg-nb-mint', 'bg-nb-peach', 'bg-nb-pink'];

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
                <header className="relative border-b-3 border-nb-ink pb-10">
                    <Doodle kind="sparkle" className="right-2 top-0 hidden w-12 sm:block lg:right-[38%]" color="text-nb-lime" rotate={-10} />
                    <Doodle kind="star" className="right-[46%] top-[55%] hidden w-10 lg:block" color="text-nb-primary" rotate={12} delay={1.2} />
                    <Reveal>
                        <Sticker tilt={-3}>Portfolio</Sticker>
                    </Reveal>
                    <div className="mt-5 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                        <Reveal className="relative z-10 max-w-2xl">
                            <h1 className="nb-display text-[2.1rem] sm:text-6xl lg:text-8xl">
                                Things I&apos;ve <Hl>built</Hl>
                            </h1>
                            <p className="mt-5 text-lg leading-relaxed text-nb-ink/80">
                                Client stores, SaaS products and side projects. Open any card to see the
                                problem behind it, how I built it and how it turned out.
                            </p>
                        </Reveal>
                        <dl className="relative z-10 flex flex-wrap gap-4">
                            {stats.map(({ label, value }, i) => (
                                <Reveal key={label} index={i} className={`nb-card nb-lift min-w-[104px] px-5 py-4 ${STAT_BG[i % STAT_BG.length]}`}>
                                    <dt className="text-xs font-bold uppercase tracking-wider text-nb-ink/80">{label}</dt>
                                    <dd className="mt-1 font-display text-3xl sm:text-4xl font-bold text-nb-ink">{value}</dd>
                                </Reveal>
                            ))}
                        </dl>
                    </div>
                </header>

                <div className="mt-10 flex w-full flex-col gap-7 [&>*:nth-child(4n+1)_article]:bg-nb-mint [&>*:nth-child(4n+2)_article]:bg-nb-peach [&>*:nth-child(4n+3)_article]:bg-nb-pink [&>*:nth-child(4n+4)_article]:bg-nb-lime">
                    {projects.length === 0 && (
                        <p className="nb-card bg-nb-lavender p-6 text-center font-semibold text-nb-ink">No projects published yet.</p>
                    )}
                    {projects.slice(0, visible).map((project, i) => (
                        <Reveal key={project.id} index={i % 6}>
                            <ProjectCaseStudy project={project} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Projects
