"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EXPERIENCES, logoTileBg } from "@/app/_lib/experience";
import { Hl, Sticker } from "@/app/_components/neo/SectionHeading";

const DOT_BGS = ["bg-nb-lime", "bg-nb-peach", "bg-nb-pink", "bg-nb-lavender", "bg-nb-mint"];

function Experience() {
    return (
        <section className="mt-14 sm:mt-24 w-full px-4 lg:px-10 xl:px-20">
            <div className="grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-10">
                <div className="lg:sticky lg:top-28 lg:self-start">
                    <Sticker tilt={-3}>Experience</Sticker>
                    <h2 className="nb-display mt-5 text-[2rem] sm:text-6xl">
                        Where I&apos;ve <Hl tone="purple">worked</Hl>
                    </h2>
                    <p className="mt-4 font-medium text-nb-ink/80">
                        Teams and companies I&apos;ve helped build products for.
                    </p>
                </div>

                <ol className="relative ml-2 border-l-3 border-nb-ink pl-5 sm:ml-4 sm:pl-8">
                    {EXPERIENCES.map((job, i) => (
                        <motion.li
                            key={`${job.company}-${job.date}`}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.45, delay: i * 0.05 }}
                            className="group relative grid gap-3 pb-10 last:pb-0 sm:grid-cols-[170px_1fr] sm:gap-6"
                        >
                            <span
                                aria-hidden="true"
                                className={`absolute -left-[32px] top-1 h-5 w-5 rounded-full border-3 border-nb-ink sm:-left-[44px] ${DOT_BGS[i % DOT_BGS.length]}`}
                            />
                            <p className="w-fit self-start rounded-full border-2.5 border-nb-ink bg-nb-paper px-3 py-0.5 font-body text-sm font-bold text-nb-ink shadow-nb-xs">{job.date.replace("–", "—")}</p>
                            <div className="nb-card nb-lift flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:gap-4 sm:p-6">
                                <span className={`relative mt-0.5 h-11 w-11 shrink-0 overflow-hidden rounded-xl border-2.5 border-nb-ink ${logoTileBg(job.logo)}`}>
                                    <Image src={job.logo} alt={job.company} fill sizes="40px" className="object-contain" />
                                </span>
                                <div className="min-w-0">
                                <h3 className="font-display text-xl font-bold uppercase leading-tight sm:text-2xl tracking-tight text-nb-ink">
                                    {job.title}
                                    <span className="font-body text-base font-semibold normal-case tracking-normal text-nb-primary-deep"><span className="hidden sm:inline"> · </span><span className="block sm:inline">{job.company}</span></span>
                                </h3>
                                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-nb-ink/85 sm:mt-3 sm:text-base">{job.description[0]}</p>
                                </div>
                            </div>
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

export default Experience;
