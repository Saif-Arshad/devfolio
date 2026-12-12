"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "@/app/_components/ui/icons";
import { ScrollProgress } from "@/app/_components/ui/scroll-bar";
import ProjectCaseStudy from "@/app/_components/projects/ProjectCaseStudy";
import ProjectShowcase from "@/app/_components/projects/ProjectShowcase";
import { Project } from "@/app/_lib/project";
import WhatWeDo from "../../about-us/_components/what-we-do";

function ProjectDetail({ project }: { project: Project }) {
    return (
        <div className="w-full sm:container mx-auto p-4 flex flex-col scroll-smooth">
            <ScrollProgress className="top-[0px] h-1.5 bg-none bg-nb-primary" />

            <Link
                href="/work"
                className="nb-btn nb-btn-light mb-8 w-fit py-2 text-sm"
            >
                <ArrowLeft className="h-4 w-4" />
                All projects
            </Link>

            <ProjectShowcase
                name={project.name}
                url={project.live_url}
                banner={project.banner}
                gallery={project.gallery || []}
            >
                <ProjectCaseStudy project={project} asPageTitle defaultOpen />
            </ProjectShowcase>

            <div className="mt-12 sm:mt-16">
                <WhatWeDo />
            </div>
        </div>
    );
}

export default ProjectDetail;
