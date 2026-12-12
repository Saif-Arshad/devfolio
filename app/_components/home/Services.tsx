"use client";

import { motion } from "framer-motion";
import { Bot, Globe, Handshake, Layers, Rocket, Server, Smartphone, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { STACKS } from "@/app/_lib/stack";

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

const HIGHLIGHTS = [
    { label: "Close collaboration", icon: Handshake },
    { label: "Fast delivery", icon: Rocket },
    { label: "Built to scale", icon: TrendingUp },
];

function Services() {
    return (
        <section className="mt-28 w-full px-4 lg:px-10 xl:px-20">
            {/* Heading */}
            <div className="mx-auto max-w-2xl text-center">
                <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm font-medium text-neutral-300">
                    Services
                </span>
                <h2 className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-6xl">What I offer</h2>
                <p className="mt-4 text-neutral-400 sm:text-lg">
                    Custom-built digital products, from websites and apps to SaaS platforms and AI agents,
                    designed to move your business forward.
                </p>
            </div>

            {/* Cards */}
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
                {SERVICES.map(({ title, description, icon: Icon, tech, span }, i) => (
                    <motion.article
                        key={title}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                        className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6 transition-colors duration-300 hover:border-white/20 sm:p-8 ${span} ${i === SERVICES.length - 1 ? "sm:col-span-2" : ""}`}
                    >
                        {/* Soft light that appears on hover */}
                        <div
                            aria-hidden
                            className="pointer-events-none absolute -top-24 right-0 h-48 w-48 rounded-full bg-white/[0.07] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                        />

                        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white">
                            <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="mt-6 text-xl font-semibold text-white sm:text-2xl">{title}</h3>
                        <p className="mt-3 leading-relaxed text-neutral-400">{description}</p>

                        <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-4 pt-8">
                            {tech.map((name) => (
                                <li key={name} className="flex flex-col items-center gap-2">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-white transition-transform duration-300 group-hover:-translate-y-0.5 [&_svg]:h-5 [&_svg]:w-5">
                                        {STACKS[name]}
                                    </span>
                                    <span className="text-[11px] text-neutral-500">
                                        {name === "Postgresql" ? "PostgreSQL" : name}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </motion.article>
                ))}
            </div>

            {/* Highlights strip */}
            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:gap-0">
                {HIGHLIGHTS.map(({ label, icon: Icon }) => (
                    <div key={label} className="flex w-full items-center gap-4 sm:flex-1">
                        <span className="hidden h-px flex-1 border-t border-dashed border-white/15 sm:block" />
                        <span className="flex w-full items-center justify-center gap-2 whitespace-nowrap text-neutral-300 sm:w-auto">
                            <Icon className="h-4 w-4 text-neutral-400" />
                            {label}
                        </span>
                        <span className="hidden h-px flex-1 border-t border-dashed border-white/15 sm:block" />
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Services;
