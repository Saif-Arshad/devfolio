"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EmblaOptionsType } from "embla-carousel";
import { ScrollProgress } from "@/app/_components/ui/scroll-bar";
import Carousel, {
    Slider,
    SliderContainer,
    SliderDotButton,
} from "@/app/_components/ui/slider";
import ProjectCaseStudy from "@/app/_components/projects/ProjectCaseStudy";
import { Project } from "@/app/_lib/project";
import WhatWeDo from "../../about-us/_components/what-we-do";

const OPTIONS: EmblaOptionsType = { loop: true };

function ProjectDetail({ project }: { project: Project }) {
    const slides = [project.banner, ...(project.gallery || [])].filter(Boolean) as string[];

    return (
        <div className="w-full sm:container mx-auto p-4 flex flex-col scroll-smooth">
            <ScrollProgress className="top-[0px]" />

            <Link
                href="/work"
                className="mb-6 flex w-fit items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
            >
                <ArrowLeft className="h-4 w-4" />
                All projects
            </Link>

            {slides.length > 1 ? (
                <Carousel options={OPTIONS} isAutoPlay={true}>
                    <SliderContainer>
                        {slides.map((slide, index) => (
                            <Slider key={index}>
                                <Image
                                    src={slide}
                                    alt={`${project.name} screenshot ${index + 1}`}
                                    width={1600}
                                    height={900}
                                    className="w-full h-auto md:h-[520px] object-cover rounded-2xl"
                                />
                            </Slider>
                        ))}
                    </SliderContainer>
                    <div className="flex justify-center py-4">
                        <SliderDotButton />
                    </div>
                </Carousel>
            ) : (
                slides[0] && (
                    <Image
                        src={slides[0]}
                        alt={project.name}
                        width={1600}
                        height={900}
                        className="w-full h-auto md:h-[520px] object-cover rounded-2xl mb-6"
                    />
                )
            )}

            <div className="mt-4">
                <ProjectCaseStudy project={project} asPageTitle defaultOpen />
            </div>

            <div className="mt-16">
                <WhatWeDo />
            </div>
        </div>
    );
}

export default ProjectDetail;
