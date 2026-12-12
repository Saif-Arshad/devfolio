"use client";

import { motion } from "framer-motion";
import { Code2, MessagesSquare, Repeat, Users } from "@/app/_components/ui/icons";
import { Hl, Sticker } from "@/app/_components/neo/SectionHeading";
import { Doodle } from "@/app/_components/neo/Doodles";

const CARD_BGS = ["bg-nb-mint", "bg-nb-peach", "bg-nb-pink", "bg-nb-lime"];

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
        <section className="relative mt-16 sm:mt-28 w-full overflow-hidden border-y-3 border-nb-ink bg-nb-lavender px-4 py-12 sm:py-16 lg:px-10 xl:px-20">
            <Doodle kind="sparkle" className="right-[6%] top-8 hidden w-14 sm:block" color="text-nb-lime" rotate={14} />
            <Doodle kind="circle" className="right-[20%] top-10 hidden w-12 lg:block" color="text-nb-primary" motion="spin" />
            <div className="relative z-10 max-w-2xl">
                <Sticker tilt={-2}>How I work</Sticker>
                <h2 className="nb-display mt-5 text-[2rem] sm:text-6xl">
                    What you can <Hl tone="purple">expect</Hl>
                </h2>
            </div>

            <div className="relative z-10 mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {PRINCIPLES.map(({ title, body, icon: Icon }, i) => (
                    <motion.div
                        key={title}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.08 }}
                        className={`nb-card nb-lift group p-7 ${CARD_BGS[i % CARD_BGS.length]}`}
                    >
                        <div className="flex items-center justify-between">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2.5 border-nb-ink bg-nb-paper shadow-nb-xs">
                                <Icon className="h-5 w-5 text-nb-ink" />
                            </span>
                            <span className="font-display text-2xl font-bold text-nb-ink/60">0{i + 1}</span>
                        </div>
                        <h3 className="mt-8 font-display text-2xl font-bold uppercase leading-tight tracking-tight text-nb-ink">{title}</h3>
                        <p className="mt-2 leading-relaxed text-nb-ink/85">{body}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

export default Principles;
