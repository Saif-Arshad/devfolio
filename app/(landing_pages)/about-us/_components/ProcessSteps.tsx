"use client";

import { motion } from "framer-motion";
import { Hl, Sticker } from "@/app/_components/neo/SectionHeading";

const STEP_BGS = ["bg-nb-mint", "bg-nb-lime", "bg-nb-peach", "bg-nb-pink"];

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
        <section className="mt-16 sm:mt-28 w-full px-4 lg:px-10 xl:px-20">
            <div className="max-w-2xl">
                <Sticker tilt={3}>Process</Sticker>
                <h2 className="nb-display mt-5 text-[2rem] sm:text-6xl">
                    From idea to <Hl>launch</Hl>
                </h2>
            </div>

            <ol className="mt-10 sm:mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {STEPS.map(({ title, body }, i) => (
                    <motion.li
                        key={title}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="nb-card nb-lift relative p-6"
                    >
                        <div className="flex items-center gap-4">
                            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-3 border-nb-ink font-display text-xl font-bold text-nb-ink shadow-nb-xs ${STEP_BGS[i % STEP_BGS.length]}`}>
                                {i + 1}
                            </span>
                            {i < STEPS.length - 1 && (
                                <span aria-hidden="true" className="hidden flex-1 border-t-3 border-dashed border-nb-ink lg:block" />
                            )}
                        </div>
                        <h3 className="mt-6 font-display text-2xl font-bold uppercase leading-tight tracking-tight text-nb-ink">{title}</h3>
                        <p className="mt-2 leading-relaxed text-nb-ink/85">{body}</p>
                    </motion.li>
                ))}
            </ol>
        </section>
    );
}

export default ProcessSteps;
