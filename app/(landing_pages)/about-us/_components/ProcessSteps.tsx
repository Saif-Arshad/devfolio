"use client";

import { motion } from "framer-motion";

const STEPS = [
    {
        title: "Understand",
        body: "I learn your goals, users and constraints, and ask the right questions up front so we're aligned from day one.",
    },
    {
        title: "Plan",
        body: "I design the architecture, choose the stack, model the data and break the work into clear milestones.",
    },
    {
        title: "Build",
        body: "I ship in short cycles with regular demos, so you see progress and can steer as we go.",
    },
    {
        title: "Launch & support",
        body: "Tested, deployed and documented, with support afterwards for fixes, tuning and new features.",
    },
];

function ProcessSteps() {
    return (
        <section className="mt-28 w-full px-4 lg:px-10 xl:px-20">
            <div className="max-w-2xl">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">Process</p>
                <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-5xl">
                    From idea to launch
                </h2>
            </div>

            <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                {STEPS.map(({ title, body }, i) => (
                    <motion.li
                        key={title}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="relative"
                    >
                        <div className="flex items-center gap-4">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 font-mono text-sm text-white">
                                {i + 1}
                            </span>
                            {i < STEPS.length - 1 && (
                                <span className="hidden h-px flex-1 bg-gradient-to-r from-white/20 to-transparent lg:block" />
                            )}
                        </div>
                        <h3 className="mt-6 text-xl font-semibold text-white">{title}</h3>
                        <p className="mt-2 leading-relaxed text-neutral-400">{body}</p>
                    </motion.li>
                ))}
            </ol>
        </section>
    );
}

export default ProcessSteps;
