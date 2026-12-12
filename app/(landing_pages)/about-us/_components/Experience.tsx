"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EXPERIENCES } from "@/app/_lib/experience";

function Experience() {
    return (
        <section className="mt-28 w-full px-4 lg:px-10 xl:px-20">
            <div className="grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-10">
                <div className="lg:sticky lg:top-28 lg:self-start">
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">Experience</p>
                    <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-5xl">
                        Where I&apos;ve worked
                    </h2>
                    <p className="mt-4 text-neutral-400">
                        Teams and companies I&apos;ve helped build products for.
                    </p>
                </div>

                <ol className="border-t border-white/10">
                    {EXPERIENCES.map((job, i) => (
                        <motion.li
                            key={`${job.company}-${job.date}`}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.45, delay: i * 0.05 }}
                            className="group grid gap-2 border-b border-white/10 py-8 sm:grid-cols-[180px_1fr] sm:gap-8"
                        >
                            <p className="font-mono text-sm text-neutral-500">{job.date.replace("–", "—")}</p>
                            <div className="flex gap-4">
                                <span className="relative mt-0.5 h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/[0.06]">
                                    <Image src={job.logo} alt={job.company} fill sizes="40px" className="object-contain" />
                                </span>
                                <div>
                                <h3 className="text-xl font-semibold text-white">
                                    {job.title}
                                    <span className="font-normal text-neutral-500"> · {job.company}</span>
                                </h3>
                                <p className="mt-3 max-w-2xl leading-relaxed text-neutral-400">{job.description[0]}</p>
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
