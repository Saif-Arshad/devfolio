"use client";

import React from 'react';
import { Briefcase, Code2, GraduationCap, MapPin } from '@/app/_components/ui/icons';
import { experiences } from '@/app/(landing_pages)/about-us/_components/CareerPath';
import { logoTileBg } from '@/app/_lib/experience';
import { Doodle } from '../neo/Doodles';
import { Hl, Sticker } from '../neo/SectionHeading';
import { Reveal } from '../neo/Reveal';


const qualifications = [
    {
        degree: "Bachelor in Computer Science",
        institution: "GC University Of Faisalabad",
        location: "Faisalabad, Pakistan",
        image: "/GC.png",
        duration: "2022 - 2026",
    },
    {
        degree: "Intermediate in Computer Science",
        institution: "Dhariwal College",
        image: "/dhariwal.jpg",
        location: "Faisalabad, Pakistan",
        duration: "2020 - 2022",
    },
    {
        degree: "Secondary School Certificate (SSC) in Computer Science",
        institution: "Dhariwal College",
        image: "/dhariwal.jpg",
        location: "Faisalabad, Pakistan",
        duration: "2018 - 2020",
    },
];


function Intro() {
    return (

        <p className="text-nb-ink/90 text-base font-normal leading-relaxed lg:text-start sm:text-center">
            Hey there! I'm <span className="font-bold text-nb-primary-deep">Saif Ur Rehman</span>, and I've been fascinated by computers since I was young.
            I’ve been working in <span className="font-bold text-nb-primary-deep">web development</span> for over 4 years
            (<span className="font-bold text-nb-primary-deep">and if you count the sleepless nights, it’s easily 5! 😄</span>)
            doing both

            <span className="font-bold text-nb-primary-deep px-1.5">

                frontend
            </span>
            (The stuff you see on the screen)
            and
            <span className="font-bold text-nb-primary-deep px-1.5">
                backend
            </span>
            (The stuff that happens behind the scenes)
            <br /><br />
            Let’s join forces to shape a brighter future in <span className="font-bold text-nb-primary-deep">technology</span> together! 🚀
        </p>


    )
}

function CardTitle({ icon: Icon, children }: { icon: typeof Briefcase; children: React.ReactNode }) {
    return (
        <h3 className="flex items-center gap-3 font-display text-2xl font-bold uppercase tracking-tight text-nb-ink sm:text-3xl">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2.5 border-nb-ink bg-nb-paper shadow-nb-xs">
                <Icon className="h-5 w-5" aria-hidden />
            </span>
            {children}
        </h3>
    );
}

function LogoTile({ src, alt }: { src: string; alt: string }) {
    return (
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border-2.5 border-nb-ink sm:h-12 sm:w-12 sm:rounded-xl ${logoTileBg(src)}`}>
            <img src={src} alt={alt} className="h-full w-full object-contain" />
        </span>
    );
}

function Education() {
    return (
        <ul className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
            {qualifications.map((qualification, index) => (
                <li key={index} className="flex items-center gap-3 rounded-2xl border-2.5 border-nb-ink bg-nb-paper p-2.5 shadow-nb-xs sm:gap-4 sm:p-4">
                    <LogoTile src={qualification.image} alt={qualification.degree} />
                    <div className="min-w-0">
                        <h4 className="text-[15px] font-bold leading-tight text-nb-ink sm:text-base">{qualification.degree}</h4>
                        <p className="mt-0.5 text-[13px] leading-snug text-nb-ink/75 sm:text-sm">{qualification.institution}</p>
                        <p className="text-[13px] leading-snug text-nb-ink/75 sm:text-sm">{qualification.location}</p>
                    </div>
                </li>
            ))}
        </ul>
    );
}

const FACTS = [
    { label: "Based in", value: "Faisalabad, Pakistan", icon: MapPin, bg: "bg-nb-lime" },
    { label: "Coding for", value: "4+ years", icon: Code2, bg: "bg-nb-peach" },
    { label: "Currently", value: experiences[0]?.role ?? "", icon: Briefcase, bg: "bg-nb-pink" },
];

function About() {
    return (
        <section className="relative border-y-3 border-nb-ink bg-nb-mint px-3 py-12 sm:px-5 sm:py-20 lg:px-10">
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                <Doodle kind="sparkle" className="right-[4%] top-8 hidden w-12 md:block" color="text-nb-lime" rotate={10} />
                <Doodle kind="squiggle" className="bottom-8 left-[3%] hidden w-20 lg:block" color="text-nb-primary" delay={1} />
            </div>

            <div className="relative z-10 mx-auto w-full">
                <Reveal className="max-w-3xl">
                    <Sticker tilt={-2}>About</Sticker>
                    <h2 className="nb-display mt-4 text-3xl sm:text-6xl">About <Hl>Me</Hl></h2>
                    <p className="mt-3 text-sm font-medium text-nb-ink/80 sm:text-base">
                        A meaningful insight into my essence – as every small detail shapes the broader story of my life.
                    </p>
                </Reveal>

                <div className="mt-8 grid gap-5 pb-2 pr-2 sm:mt-10 sm:gap-6 lg:grid-cols-12">
                    {/* Intro story */}
                    <Reveal index={1} className="lg:col-span-7 lg:col-start-6">
                        <div className="nb-card h-full p-5 sm:p-8">
                            <Intro />
                        </div>
                    </Reveal>

                    {/* Quick facts */}
                    <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
                        {FACTS.map(({ label, value, icon: Icon, bg }, i) => (
                            <Reveal key={label} index={i + 2}>
                                <div className={`nb-card nb-lift flex h-full flex-row items-center gap-3 p-3.5 shadow-nb-sm sm:flex-col sm:items-start sm:p-4 ${bg}`}>
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2.5 border-nb-ink bg-nb-paper">
                                        <Icon className="h-4 w-4" aria-hidden />
                                    </span>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-nb-ink/70">{label}</p>
                                        <p className="font-display text-xl font-bold uppercase leading-tight text-nb-ink">{value}</p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>

                    {/* Education: left column on desktop, below the facts on mobile */}
                    <Reveal className="lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
                        <div className="nb-card h-full bg-nb-pink p-4 sm:p-8">
                            <CardTitle icon={GraduationCap}>Education</CardTitle>
                            <Education />
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

export default About;
