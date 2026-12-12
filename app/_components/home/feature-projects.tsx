import { getFeaturedProjects } from '@/app/_lib/projects-data';
import ProjectCaseStudy from '@/app/_components/projects/ProjectCaseStudy';
import { CircleArrowOutUpRightIcon } from 'lucide-react';
import Link from 'next/link'
import React from 'react'

async function FeatureProjects() {
    const projects = await getFeaturedProjects();
    if (projects.length === 0) return null;

    return (
        <div className='flex items-center flex-col w-full mt-10 px-4 lg:px-10 xl:px-20'>
            <div className='flex flex-col-reverse sm:flex-row justify-between w-full border-b border-neutral-500 border-dashed pb-4'>
                <h3 className='text-xl sm:text-2xl font-semibold text-gray-200'>
                    Featured Projects.
                    <span className='block text-sm text-primaryColor font-normal'>
                        A few projects I'm proud of.
                    </span>
                </h3>

                <Link href={`/work`}>
                    <button className='sm:bg-emerald-700 sm:hover:bg-emerald-800 items-center flex text-primaryColor sm:text-white sm:p-2 sm:rounded-full mb-5 sm:mb-0 sm:px-5 group'>
                        <CircleArrowOutUpRightIcon className='h-4 me-2 w-4 sm:hidden' />
                        View All
                    </button>
                </Link>
            </div>

            <div className="mt-12 flex w-full flex-col gap-5">
                {projects.map((project) => (
                    <ProjectCaseStudy key={project.id} project={project} />
                ))}
            </div>
        </div>
    )
}

export default FeatureProjects
