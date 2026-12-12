import React from 'react'
import Projects from './_components'
import { getPublishedProjects } from '@/app/_lib/projects-data'

export const revalidate = 3600

async function page() {
    const projects = await getPublishedProjects()
    return <Projects projects={projects} />
}

export default page
