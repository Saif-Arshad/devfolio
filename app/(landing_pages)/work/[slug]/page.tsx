import React from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import ProjectDetail from '../_components/ProjectDetail'
import { getProjectBySlug, getPublishedProjects } from '@/app/_lib/projects-data'

export const revalidate = 3600

export async function generateStaticParams() {
    const projects = await getPublishedProjects()
    return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const project = await getProjectBySlug(params.slug)
    if (!project) return {}
    return {
        title: `${project.name} | Saif Ur Rehman`,
        description: project.description ?? undefined,
        openGraph: project.banner ? { images: [project.banner] } : undefined,
    }
}

async function page({ params }: { params: { slug: string } }) {
    const project = await getProjectBySlug(params.slug)
    if (!project) notFound()

    return (
        <div className="flex flex-wrap w-full px-1 sm:px-5 lg:px-10 items-start mb-12 sm:mb-20">
            <ProjectDetail project={project} />
        </div>
    )
}

export default page
