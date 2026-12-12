"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCES } from "@/app/_lib/experience";
import { STACKS } from "@/app/_lib/stack";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
};

const STATS = [
    { value: "4+", label: "Years of experience" },
    { value: String(EXPERIENCES.length), label: "Companies worked with" },
    { value: `${Math.floor(Object.keys(STACKS).length / 10) * 10}+`, label: "Technologies used" },
];

function AboutIntro() {
    return (
        <section className="w-full px-4 pt-10 lg:px-10 xl:px-20">
            <motion.div
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.08 } } }}
                className="max-w-4xl"
            >
                <div>
                    <motion.p
                        variants={fadeUp}
                        className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500"
                    >
                        About me
                    </motion.p>
                    <motion.h1
                        variants={fadeUp}
                        className="mt-5 text-4xl font-semibold leading-[1.1] text-white sm:text-6xl"
                    >
                        I build web apps, SaaS products and AI agents that people enjoy using.
                    </motion.h1>
                    <motion.div variants={fadeUp} className="mt-8 max-w-2xl space-y-4 text-neutral-400 sm:text-lg">
                        <p>
                            I&apos;m Saif Ur Rehman, a full stack engineer with 4+ years of experience turning ideas
                            into fast, reliable products. I work across the whole stack, from polished interfaces to
                            the APIs, databases and cloud infrastructure behind them.
                        </p>
                        <p>
                            Lately most of my work is with AI: LLM-powered features, RAG pipelines and agents that
                            use tools to get real work done. I care about clean code, clear communication and
                            shipping on time.
                        </p>
                    </motion.div>
                    <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
                        <Link
                            href="/contact-us"
                            className="group flex items-center gap-3 rounded-full bg-white py-[5px] pl-5 pr-[5px] text-[17px] font-medium text-neutral-950 transition-colors duration-200 hover:bg-neutral-200"
                        >
                            Let&apos;s talk
                            <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-neutral-950 text-white transition-transform duration-300 group-hover:rotate-45">
                                <ArrowUpRight className="h-[19px] w-[19px]" />
                            </span>
                        </Link>
                        <Link
                            href="/resume"
                            className="rounded-full border border-white/15 px-5 py-[10px] text-[17px] font-medium text-white transition-colors duration-200 hover:border-white/40"
                        >
                            View resume
                        </Link>
                    </motion.div>
                </div>

            </motion.div>

            {/* Stats */}
            <motion.dl
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mt-20 grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            >
                {STATS.map(({ value, label }) => (
                    <div key={label} className="px-2 py-8 sm:px-8">
                        <dt className="text-sm text-neutral-500">{label}</dt>
                        <dd className="mt-2 text-4xl font-semibold text-white sm:text-5xl">{value}</dd>
                    </div>
                ))}
            </motion.dl>
        </section>
    );
}

export default AboutIntro;
