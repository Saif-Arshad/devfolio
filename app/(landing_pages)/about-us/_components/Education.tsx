"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EDUCATION } from "@/app/_lib/experience";
import { Hl, Sticker } from "@/app/_components/neo/SectionHeading";
import { Doodle } from "@/app/_components/neo/Doodles";

const CARD_BGS = ["bg-nb-lavender", "bg-nb-lime", "bg-nb-pink"];

function Education() {
    return (
        <section className="relative mt-16 sm:mt-28 w-full overflow-hidden border-y-3 border-nb-ink bg-nb-peach px-4 py-12 sm:py-16 lg:px-10 xl:px-20">
            <Doodle kind="sparkle" className="right-6 top-6 hidden w-12 sm:block" color="text-nb-primary" rotate={-10} />
            <div className="relative z-10 grid gap-10 lg:grid-cols-[300px_1fr]">
                <div>
                    <Sticker tilt={3}>Education</Sticker>
                    <h2 className="nb-display mt-5 text-[2rem] sm:text-6xl">
                        Where I <Hl>studied</Hl>
                    </h2>
                </div>

                <ul className="grid gap-4 md:grid-cols-3">
                    {EDUCATION.map((item, i) => (
                        <motion.li
                            key={item.degree}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.45, delay: i * 0.08 }}
                            className={`nb-card nb-lift flex flex-col p-6 ${CARD_BGS[i % CARD_BGS.length]}`}
                        >
                            <div className="flex items-center justify-between">
                                <span className="relative h-12 w-12 overflow-hidden rounded-xl border-2.5 border-nb-ink bg-nb-paper">
                                    <Image
                                        src={item.logo}
                                        alt={item.institution}
                                        fill
                                        sizes="48px"
                                        className="object-contain"
                                    />
                                </span>
                                <span className="rounded-full border-2.5 border-nb-ink bg-nb-paper px-2.5 py-0.5 text-xs font-bold text-nb-ink">{item.duration}</span>
                            </div>
                            <h3 className="mt-8 font-display text-xl font-bold uppercase leading-tight tracking-tight text-nb-ink">{item.degree}</h3>
                            <p className="mt-2 font-medium text-nb-ink/80">{item.institution}</p>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default Education;
