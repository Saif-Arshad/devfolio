"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EXPERIENCES } from "@/app/_lib/experience";

function Companies() {
    return (
        <section className="mt-24 w-full px-4 lg:px-10 xl:px-20">
            <p className="text-center text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                Companies I&apos;ve worked with
            </p>

            <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {EXPERIENCES.map((job, i) => (
                    <motion.li
                        key={job.company}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.06 }}
                        className={`group flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.05] ${
                            i === EXPERIENCES.length - 1 ? "col-span-2 sm:col-span-1" : ""
                        }`}
                    >
                        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/[0.06]">
                            <Image
                                src={job.logo}
                                alt={job.company}
                                fill
                                sizes="44px"
                                className="object-contain transition-transform duration-300 group-hover:scale-105"
                            />
                        </span>
                        <span className="min-w-0">
                            <span className="block truncate font-medium text-white">{job.company}</span>
                            <span className="block truncate text-xs text-neutral-500">{job.title}</span>
                        </span>
                    </motion.li>
                ))}
            </ul>
        </section>
    );
}

export default Companies;
