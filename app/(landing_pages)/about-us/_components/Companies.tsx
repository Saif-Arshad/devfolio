"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EXPERIENCES, logoTileBg } from "@/app/_lib/experience";
import { Sticker } from "@/app/_components/neo/SectionHeading";
import { Doodle } from "@/app/_components/neo/Doodles";

const CARD_BGS = ["bg-nb-paper", "bg-nb-lime", "bg-nb-peach", "bg-nb-pink", "bg-nb-lavender"];

function Companies() {
    return (
        <section className="relative mt-6 w-full overflow-hidden border-y-3 border-nb-ink bg-nb-mint px-4 py-12 sm:mt-16 sm:py-16 lg:mt-24 lg:px-10 xl:px-20">
            <Doodle kind="star" className="right-6 top-6 hidden w-10 sm:block" color="text-nb-primary" rotate={10} />
            <Doodle kind="squiggle" className="bottom-6 left-6 hidden w-16 md:block" color="text-nb-green" delay={1} />
            <p className="relative z-10 text-center">
                <Sticker tilt={2}>Companies I&apos;ve worked with</Sticker>
            </p>

            <ul className="relative z-10 mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {EXPERIENCES.map((job, i) => (
                    <motion.li
                        key={job.company}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.06 }}
                        className={`nb-card nb-lift group flex min-w-0 items-center gap-3 rounded-2xl p-3 shadow-nb-sm sm:p-4 ${CARD_BGS[i % CARD_BGS.length]} ${
                            i === EXPERIENCES.length - 1 ? "col-span-2 sm:col-span-1" : ""
                        }`}
                    >
                        <span className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border-2.5 border-nb-ink ${logoTileBg(job.logo)}`}>
                            <Image
                                src={job.logo}
                                alt={job.company}
                                fill
                                sizes="44px"
                                className="object-contain transition-transform duration-300 group-hover:scale-105"
                            />
                        </span>
                        <span className="min-w-0">
                            <span className="block truncate font-bold text-nb-ink">{job.company}</span>
                            <span className="block truncate text-xs font-medium text-nb-ink/75">{job.title}</span>
                        </span>
                    </motion.li>
                ))}
            </ul>
        </section>
    );
}

export default Companies;
