import { getFeaturedProjects } from '@/app/_lib/projects-data';
import ProjectCaseStudy from '@/app/_components/projects/ProjectCaseStudy';
import { CircleArrowOutUpRightIcon } from '@/app/_components/ui/icons';
import Link from 'next/link'
import React from 'react'
import { Doodle } from '@/app/_components/neo/Doodles';
import { Hl, Sticker } from '@/app/_components/neo/SectionHeading';
import { Reveal } from '@/app/_components/neo/Reveal';

async function FeatureProjects() {
    const projects = await getFeaturedProjects();
    if (projects.length === 0) return null;

    return (
        <section className='relative flex items-center flex-col w-full overflow-hidden border-y-3 border-nb-ink bg-nb-lavender py-12 sm:py-20 px-4 lg:px-10 xl:px-20'>
            <Doodle kind="star" className="right-[4%] top-8 hidden w-12 md:block" color="text-nb-primary" rotate={-8} />
            <Doodle kind="squiggle" className="bottom-6 left-[2%] hidden w-20 lg:block" color="text-nb-green" delay={1.2} />
            <Reveal className='relative z-10 flex flex-col-reverse sm:flex-row justify-between sm:items-end gap-4 w-full border-b-3 border-dashed border-nb-ink pb-6'>
                <div>
                <Sticker tilt={2}>Work</Sticker>
                <h3 className='nb-display mt-5 text-3xl sm:text-6xl'>
                    <Hl>Featured</Hl> Projects.
                    <span className='mt-3 block font-body text-base font-medium normal-case tracking-normal text-nb-ink/80'>
                        A few projects I'm proud of.
                    </span>
                </h3>
                </div>

                <Link href={`/work`} className='hidden sm:block sm:self-auto'>
                    <button className='nb-btn nb-btn-ink group'>
                        <CircleArrowOutUpRightIcon className='h-4 w-4 sm:hidden' />
                        View All
                    </button>
                </Link>
            </Reveal>

            <div className="relative z-10 mt-12 flex w-full flex-col gap-7 [&>*:nth-child(4n+1)_article]:bg-nb-mint [&>*:nth-child(4n+2)_article]:bg-nb-peach [&>*:nth-child(4n+3)_article]:bg-nb-pink [&>*:nth-child(4n+4)_article]:bg-nb-lime">
                {projects.map((project, index) => (
                    <Reveal key={project.id} index={index}>
                        <ProjectCaseStudy project={project} />
                    </Reveal>
                ))}
            </div>
        </section>
    )
}

export default FeatureProjects
