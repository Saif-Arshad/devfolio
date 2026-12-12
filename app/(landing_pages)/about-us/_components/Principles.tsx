"use client";

import { motion } from "framer-motion";
import { Code2, MessagesSquare, Repeat, Users } from "lucide-react";

const PRINCIPLES = [
    {
        title: "Clean, lasting code",
        body: "Readable, typed and tested code that your team can pick up and extend long after launch.",
        icon: Code2,
    },
    {
        title: "Clear communication",
        body: "Regular updates, honest timelines and no surprises. You always know where the project stands.",
        icon: MessagesSquare,
    },
    {
        title: "Ship, then improve",
        body: "Working features early and often, with room for your feedback at every step.",
        icon: Repeat,
    },
    {
        title: "A real teammate",
        body: "I fit into your workflow, whether that means leading development or slotting into an existing team.",
        icon: Users,
    },
];

function Principles() {
    return (
        <section className="mt-28 w-full px-4 lg:px-10 xl:px-20">
            <div className="max-w-2xl">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">How I work</p>
                <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-5xl">
                    What you can expect
                </h2>
            </div>

            <div className="mt-12 grid gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
                {PRINCIPLES.map(({ title, body, icon: Icon }, i) => (
                    <motion.div
                        key={title}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.08 }}
                        className="group bg-neutral-950 p-7 transition-colors duration-300 hover:bg-neutral-900"
                    >
                        <div className="flex items-center justify-between">
                            <Icon className="h-6 w-6 text-white" />
                            <span className="font-mono text-sm text-neutral-600">0{i + 1}</span>
                        </div>
                        <h3 className="mt-10 text-lg font-semibold text-white">{title}</h3>
                        <p className="mt-2 leading-relaxed text-neutral-400">{body}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

export default Principles;
