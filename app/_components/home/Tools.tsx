"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { STACKS } from "@/app/_lib/stack";

// Every tool name must be a key of STACKS (or of STACK_KEY below), which supplies its icon.
const CATEGORIES: { name: string; blurb: string; tools: string[] }[] = [
    {
        name: "AI & Agents",
        blurb: "LLM apps, autonomous agents, RAG pipelines and model integrations.",
        tools: [
            "Agentic AI", "AI Agents", "LLMs", "OpenAI", "Claude", "Anthropic", "Gemini", "Meta Llama",
            "Hugging Face", "LangChain", "LangGraph", "Ollama", "Perplexity", "ElevenLabs", "MCP", "RAG",
            "Vector DBs", "Prompt Engineering", "GitHub Copilot", "PyTorch", "TensorFlow", "Jupyter",
            "NumPy", "Pandas", "scikit-learn",
        ],
    },
    {
        name: "Frontend",
        blurb: "Fast, accessible and animated interfaces for the web.",
        tools: [
            "HTML", "CSS", "SCSS", "JavaScript", "TypeScript", "React Js", "Next Js", "Vue Js", "Nuxt Js",
            "Gatsby", "Redux", "TanStack Query", "Tailwind Css", "shadcn/ui", "MUI", "Ant Design", "Next UI",
            "Bootstrap", "Styled Components", "Framer Motion", "GSAP", "Three Js", "PWA", "Vite", "Webpack",
            "Turborepo",
        ],
    },
    {
        name: "Mobile",
        blurb: "Cross-platform apps for iOS and Android.",
        tools: ["React Native", "Expo", "Flutter"],
    },
    {
        name: "Backend",
        blurb: "APIs, real-time services, payments and auth.",
        tools: [
            "Node Js", "Express", "Nest Js", "Bun", "Python", "FastAPI", "Django", "Flask", "C++", "EJS",
            "GraphQL", "tRPC", "Socket", "WebRTC", "Zod", "Kafka", "RabbitMQ", "Stripe", "Klarna",
            "Auth0", "Clerk", "Strapi", "Sanity", "Zapier",
        ],
    },
    {
        name: "Databases",
        blurb: "SQL, NoSQL, search and the ORMs that tie them together.",
        tools: [
            "PostgreSQL", "MySQL", "MongoDB", "SQLite", "Redis", "Elasticsearch", "DynamoDB",
            "Prisma", "Drizzle", "Supabase", "Firebase", "AppWrite",
        ],
    },
    {
        name: "Cloud & DevOps",
        blurb: "Deploying, scaling and automating in the cloud.",
        tools: [
            "AWS", "AWS Lambda", "Amazon S3", "Amazon EC2", "Google Cloud", "Cloudflare", "Vercel",
            "Netlify", "Render", "Railway", "Docker", "Kubernetes", "Terraform", "GitHub Actions",
            "Jenkins", "CircleCI", "Nginx", "Linux",
        ],
    },
    {
        name: "Testing & Tools",
        blurb: "Testing, monitoring, design and day-to-day workflow.",
        tools: [
            "Jest", "Vitest", "Cypress", "Storybook", "Postman", "Sentry", "Git", "GitHub", "Figma",
            "Notion", "Jira",
        ],
    },
];

// STACKS spells PostgreSQL as "Postgresql"; map display names to its keys where they differ.
const STACK_KEY: Record<string, string> = { PostgreSQL: "Postgresql" };

const pad = (n: number) => String(n).padStart(2, "0");

function Tools() {
    const [active, setActive] = useState(0);
    const current = CATEGORIES[active];

    return (
        <section className="mt-28 w-full px-4 lg:px-10 xl:px-20">
            {/* Heading */}
            <div className="max-w-2xl">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">Toolbox</p>
                <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-5xl">
                    Tools I&apos;ve worked with
                </h2>
                <p className="mt-4 text-neutral-400 sm:text-lg">
                    The languages, frameworks, AI models and platforms I use to design, build and ship
                    products, from the first prototype to production.
                </p>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-10">
                {/* Category list */}
                <div
                    role="tablist"
                    aria-label="Tool categories"
                    aria-orientation="vertical"
                    className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0"
                >
                    {CATEGORIES.map((cat, i) => {
                        const selected = i === active;
                        return (
                            <button
                                key={cat.name}
                                role="tab"
                                aria-selected={selected}
                                onClick={() => setActive(i)}
                                className={`group relative flex shrink-0 items-center gap-4 rounded-2xl px-4 py-3 text-left transition-colors duration-300 lg:py-4 ${
                                    selected ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                                }`}
                            >
                                {selected && (
                                    <motion.span
                                        layoutId="tools-active-bar"
                                        className="absolute inset-y-3 left-0 hidden w-[3px] rounded-full bg-white lg:block"
                                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                                    />
                                )}
                                <span
                                    className={`font-mono text-sm transition-colors duration-300 ${
                                        selected ? "text-white" : "text-neutral-600 group-hover:text-neutral-400"
                                    }`}
                                >
                                    {pad(i + 1)}
                                </span>
                                <span
                                    className={`whitespace-nowrap text-base font-medium transition-colors duration-300 lg:flex-1 lg:text-lg ${
                                        selected ? "text-white" : "text-neutral-500 group-hover:text-neutral-200"
                                    }`}
                                >
                                    {cat.name}
                                </span>
                                <span className="hidden text-sm text-neutral-600 lg:inline">{cat.tools.length}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Tools panel */}
                <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-5 sm:p-8">
                    {/* Soft light at the top of the panel */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-white/[0.06] blur-3xl"
                    />

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current.name}
                            role="tabpanel"
                            initial="hidden"
                            animate="show"
                            exit="exit"
                            variants={{
                                hidden: {},
                                show: { transition: { staggerChildren: 0.025 } },
                                exit: { opacity: 0, transition: { duration: 0.15 } },
                            }}
                            className="relative"
                        >
                            <motion.div
                                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                                className="mb-8 flex flex-col gap-2 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between"
                            >
                                <div>
                                    <h3 className="text-2xl font-semibold text-white sm:text-3xl">{current.name}</h3>
                                    <p className="mt-2 text-neutral-400">{current.blurb}</p>
                                </div>
                                <p className="shrink-0 font-mono text-sm text-neutral-500">
                                    {pad(current.tools.length)} tools
                                </p>
                            </motion.div>

                            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-6">
                                {current.tools.map((tool) => (
                                    <motion.li
                                        key={tool}
                                        variants={{
                                            hidden: { opacity: 0, y: 14, scale: 0.96 },
                                            show: { opacity: 1, y: 0, scale: 1 },
                                        }}
                                        transition={{ duration: 0.3, ease: "easeOut" }}
                                        className="group flex aspect-square flex-col items-center justify-center gap-3 rounded-2xl border border-white/[0.06] bg-neutral-950/50 p-3 text-center transition-[border-color,background-color,transform] duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-neutral-900/80"
                                    >
                                        <span className="text-white transition-transform duration-300 group-hover:scale-110 [&_svg]:h-8 [&_svg]:w-8 sm:[&_svg]:h-9 sm:[&_svg]:w-9">
                                            {STACKS[STACK_KEY[tool] ?? tool]}
                                        </span>
                                        <span className="line-clamp-2 text-xs font-medium leading-tight text-neutral-400 transition-colors duration-300 group-hover:text-white sm:text-[13px]">
                                            {tool}
                                        </span>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}

export default Tools;
