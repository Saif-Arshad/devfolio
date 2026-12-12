"use client";

import { MotionConfig, motion } from "framer-motion";
import { Bot, CircleArrowOutUpRightIcon, Globe, Layers, Server, Smartphone } from "@/app/_components/ui/icons";
import type { Icon as LucideIcon } from "@/app/_components/ui/icons";
import Link from "next/link";
import { STACKS } from "@/app/_lib/stack";
import { Doodle } from "../neo/Doodles";
import { Hl, Sticker } from "../neo/SectionHeading";
import { Reveal } from "../neo/Reveal";

const CARD_BGS = ["bg-nb-mint", "bg-nb-peach", "bg-nb-lavender", "bg-nb-pink", "bg-nb-lime"];

type Service = {
    title: string;
    description: string;
    icon: LucideIcon;
    tech: string[]; // keys of STACKS
    span: string;
};

const SERVICES: Service[] = [
    {
        title: "Website Development",
        description:
            "Fast, responsive and SEO-friendly websites that look great on every screen and turn visitors into customers.",
        icon: Globe,
        tech: ["Next Js", "React Js", "TypeScript", "Tailwind Css", "Framer Motion"],
        span: "lg:col-span-3",
    },
    {
        title: "Mobile App Development",
        description:
            "Cross-platform iOS and Android apps with smooth, native-feeling experiences from a single codebase.",
        icon: Smartphone,
        tech: ["React Native", "Expo", "Flutter", "Firebase", "TypeScript"],
        span: "lg:col-span-3",
    },
    {
        title: "Backend Development",
        description:
            "Secure, well-structured APIs and services, with databases, auth, payments and real-time features built in.",
        icon: Server,
        tech: ["Node Js", "Nest Js", "Python", "Postgresql", "Redis"],
        span: "lg:col-span-2",
    },
    {
        title: "SaaS Applications",
        description:
            "End-to-end SaaS products with subscriptions, dashboards and multi-tenant architecture that scales with you.",
        icon: Layers,
        tech: ["Next Js", "Stripe", "Supabase", "Docker", "AWS"],
        span: "lg:col-span-2",
    },
    {
        title: "Agentic AI",
        description:
            "AI agents and LLM-powered features that reason, use tools and automate real work inside your product.",
        icon: Bot,
        tech: ["OpenAI", "Claude", "LangChain", "LangGraph", "MCP"],
        span: "lg:col-span-2",
    },
];

function Services() {
    return (
        <MotionConfig reducedMotion="user">
        <section className="relative w-full overflow-hidden px-4 py-12 sm:py-24 lg:px-10 xl:px-20">
            <Doodle kind="star" className="left-[4%] top-12 hidden w-12 md:block" color="text-nb-primary" rotate={-12} />
            <Doodle kind="sparkle" className="right-[5%] top-20 hidden w-14 md:block" color="text-nb-lime" rotate={6} delay={1} />
            {/* Heading */}
            <Reveal className="relative z-10 flex w-full flex-col-reverse justify-between gap-4 border-b-3 border-dashed border-nb-ink pb-6 sm:flex-row sm:items-end">
                <div>
                    <Sticker tilt={2}>Services</Sticker>
                    <h3 className="nb-display mt-5 text-3xl sm:text-6xl">
                        What I <Hl>offer</Hl>.
                        <span className="mt-3 block max-w-2xl font-body text-base font-medium normal-case tracking-normal text-nb-ink/80">
                            Custom-built digital products, from websites and apps to SaaS platforms and AI agents,
                            designed to move your business forward.
                        </span>
                    </h3>
                </div>

                <Link href="/services" className="hidden sm:block sm:self-auto">
                    <button className="nb-btn nb-btn-ink group">
                        <CircleArrowOutUpRightIcon className="h-4 w-4 sm:hidden" />
                        View All
                    </button>
                </Link>
            </Reveal>

            {/* Cards */}
            <div className="relative z-10 mt-10 sm:mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
                {SERVICES.map(({ title, description, tech, span }, i) => (
                    <motion.article
                        key={title}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                        className={`group relative flex ${span} ${i === SERVICES.length - 1 ? "sm:col-span-2" : ""}`}
                    >
                        <div className={`nb-card nb-lift flex w-full flex-col p-6 sm:p-8 ${CARD_BGS[i % CARD_BGS.length]}`}>
                        <h3 className="nb-display text-2xl sm:text-3xl">{title}</h3>
                        <p className="mt-3 font-medium leading-relaxed text-nb-ink/85">{description}</p>

                        <ul className="mt-auto grid grid-cols-4 gap-x-2 gap-y-4 pt-8 sm:flex sm:flex-wrap sm:gap-x-5">
                            {tech.map((name) => (
                                <li key={name} className="flex flex-col items-center gap-2">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2.5 border-nb-ink bg-nb-paper text-nb-ink transition-transform duration-300 group-hover:-translate-y-0.5 [&_svg]:h-5 [&_svg]:w-5">
                                        {STACKS[name]}
                                    </span>
                                    <span className="text-center text-[11px] font-semibold leading-tight text-nb-ink/80">
                                        {name === "Postgresql" ? "PostgreSQL" : name}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        </div>
                    </motion.article>
                ))}
            </div>
        </section>
        </MotionConfig>
    );
}

export default Services;
