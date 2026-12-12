"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EDUCATION } from "@/app/_lib/experience";

function Education() {
    return (
        <section className="mt-28 w-full px-4 lg:px-10 xl:px-20">
            <div className="grid gap-10 lg:grid-cols-[300px_1fr]">
                <div>
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">Education</p>
                    <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-5xl">
                        Where I studied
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
                            className="flex flex-col rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6"
                        >
                            <div className="flex items-center justify-between">
                                <span className="relative h-12 w-12 overflow-hidden rounded-xl border border-white/10 bg-white/[0.06]">
                                    <Image
                                        src={item.logo}
                                        alt={item.institution}
                                        fill
                                        sizes="48px"
                                        className="object-contain"
                                    />
                                </span>
                                <span className="font-mono text-sm text-neutral-500">{item.duration}</span>
                            </div>
                            <h3 className="mt-8 text-lg font-semibold leading-snug text-white">{item.degree}</h3>
                            <p className="mt-2 text-neutral-400">{item.institution}</p>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default Education;
