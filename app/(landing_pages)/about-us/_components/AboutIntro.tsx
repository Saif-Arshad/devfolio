"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "@/app/_components/ui/icons";
import { EXPERIENCES } from "@/app/_lib/experience";
import { STACKS } from "@/app/_lib/stack";
import { Doodle } from "@/app/_components/neo/Doodles";
import { Sticker } from "@/app/_components/neo/SectionHeading";

const SPRING = [0.34, 1.56, 0.64, 1] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const STATS = [
    { value: "4+", label: "Years of experience" },
    { value: String(EXPERIENCES.length), label: "Companies worked with" },
    { value: `${Math.floor(Object.keys(STACKS).length / 10) * 10}+`, label: "Technologies used" },
];

// Each stat becomes a small tilted sticker around the photo.
const STAT_STICKERS = [
    { bg: "bg-nb-mint", pos: "-left-3 top-6 sm:-left-8", tilt: -6 },
    { bg: "bg-nb-peach", pos: "-right-3 top-[42%] sm:-right-8", tilt: 5 },
    { bg: "bg-nb-pink", pos: "-bottom-5 left-4 sm:left-2", tilt: -3 },
];

// Headline split into lines; the words are unchanged, only broken and highlighted.
const HEADLINE: { text: string; className?: string }[][] = [
    [{ text: "I build web apps, SaaS products" }],
    [{ text: "and " }, { text: "AI agents", className: "nb-hl-purple" }, { text: " that people" }],
    [{ text: "enjoy", className: "nb-hl-green" }, { text: " using." }],
];

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};

function AboutIntro() {
    const reduce = useReducedMotion();
    const initial = reduce ? false : "hidden";

    return (
        <section className="relative w-full overflow-hidden px-4 pb-12 pt-8 sm:pb-16 sm:pt-12 lg:px-10 xl:px-20">
            <Doodle kind="squiggle" className="left-[46%] top-6 hidden w-20 lg:block" color="text-nb-pop" rotate={-6} delay={0.6} />

            <div className="relative z-10 grid items-center gap-10 sm:gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
                {/* Copy */}
                <motion.div
                    initial={initial}
                    animate="show"
                    variants={{ show: { transition: { staggerChildren: 0.08 } } }}
                    className="min-w-0"
                >
                    <motion.div variants={fadeUp}>
                        <Sticker tilt={-3}>About me</Sticker>
                    </motion.div>

                    <h1 className="nb-display mt-6 text-[2rem] leading-[1.02] xs:text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-6xl">
                        {HEADLINE.map((line, i) => (
                            <span key={i} className="inline lg:block lg:overflow-hidden lg:pb-[0.06em]">
                                <motion.span
                                    className="inline lg:block"
                                    initial={reduce ? false : { y: "105%" }}
                                    animate={{ y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.15 + i * 0.08, ease: EASE_OUT }}
                                >
                                    {line.map((part, j) => (
                                        <span key={j} className={part.className}>
                                            {part.text}
                                        </span>
                                    ))}
                                </motion.span>
                                {i < HEADLINE.length - 1 && " "}
                            </span>
                        ))}
                    </h1>

                    <motion.div
                        variants={fadeUp}
                        className="mt-8 max-w-2xl space-y-4 border-l-3 border-nb-ink pl-5 leading-relaxed text-nb-ink/85 sm:text-lg"
                    >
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
                            className="nb-btn nb-btn-primary group gap-3 py-[5px] pl-5 pr-[5px] text-lg"
                        >
                            Let&apos;s talk
                            <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full border-2.5 border-nb-ink bg-nb-paper text-nb-ink transition-transform duration-300 group-hover:rotate-45">
                                <ArrowUpRight className="h-[19px] w-[19px]" />
                            </span>
                        </Link>
                        <Link href="/resume" className="nb-btn nb-btn-light text-lg hover:bg-nb-lime">
                            View resume
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Sticker collage */}
                <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[360px] lg:max-w-[420px]">
                    <Doodle kind="sparkle" className="-right-2 -top-8 w-12 sm:w-16" color="text-nb-lime" rotate={-8} />
                    <Doodle kind="star" className="-bottom-10 right-6 w-10 sm:w-12" color="text-nb-primary" rotate={12} delay={1.2} />
                    <Doodle kind="circle" className="-left-10 bottom-1/4 hidden w-14 xl:block" color="text-nb-green" motion="spin" />

                    <motion.div
                        className="relative aspect-[4/5] w-full"
                        initial={reduce ? false : { opacity: 0, scale: 0.85, rotate: -6 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.7, delay: 0.25, ease: SPRING }}
                    >
                        {/* Pastel block behind the photo */}
                        <div
                            aria-hidden
                            className="absolute inset-0 translate-x-4 translate-y-4 -rotate-[4deg] rounded-[28px] border-3 border-nb-ink bg-nb-lavender shadow-nb"
                        />
                        {/* Photo card */}
                        <div className="relative h-full w-full rotate-[3deg] overflow-hidden rounded-[24px] border-3 border-nb-ink bg-nb-paper shadow-nb-lg">
                            <img
                                src="/images/icon.jpg"
                                alt="Saif Ur Rehman"
                                className="h-full w-full object-cover"
                            />
                        </div>

                        {/* Stat stickers */}
                        <dl>
                            {STATS.map(({ value, label }, i) => {
                                const s = STAT_STICKERS[i % STAT_STICKERS.length];
                                return (
                                    <motion.div
                                        key={label}
                                        className={`absolute z-10 flex flex-col-reverse rounded-2xl border-3 border-nb-ink px-3 py-2 shadow-nb-sm sm:px-4 sm:py-2.5 ${s.pos} ${s.bg}`}
                                        initial={reduce ? false : { opacity: 0, scale: 0.3, rotate: 0 }}
                                        animate={{ opacity: 1, scale: 1, rotate: s.tilt }}
                                        whileHover={reduce ? undefined : { rotate: 0, scale: 1.06, transition: { duration: 0.2, delay: 0 } }}
                                        transition={{ duration: 0.5, delay: 0.6 + i * 0.12, ease: SPRING }}
                                    >
                                        <dt className="mt-1 max-w-[9rem] text-[11px] font-bold uppercase leading-tight tracking-wide text-nb-ink/80 sm:text-xs">
                                            {label}
                                        </dt>
                                        <dd className="font-display text-3xl font-bold leading-none text-nb-ink sm:text-4xl">
                                            {value}
                                        </dd>
                                    </motion.div>
                                );
                            })}
                        </dl>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default AboutIntro;
