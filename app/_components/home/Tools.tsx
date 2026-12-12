import type { ReactNode } from "react";
import { STACKS } from "@/app/_lib/stack";
import { Doodle } from "../neo/Doodles";
import { Hl, SectionHeading } from "../neo/SectionHeading";
import { Reveal } from "../neo/Reveal";

const CARD_BGS = ["bg-nb-lavender", "bg-nb-mint", "bg-nb-peach", "bg-nb-pink", "bg-nb-lime", "bg-nb-paper", "bg-nb-lavender"];

// Bento spans on the 6-column desktop grid, by category name.
const SPANS: Record<string, string> = {
    "AI & Agents": "lg:col-span-3",
    Frontend: "lg:col-span-3",
    Backend: "lg:col-span-3",
    Databases: "lg:col-span-2",
    Mobile: "lg:col-span-1",
    "Cloud & DevOps": "lg:col-span-4",
    "Testing & Tools": "lg:col-span-2",
};

// Every tool name must be a key of STACKS (or of STACK_KEY below), which supplies its icon.
export const CATEGORIES: { name: string; blurb: string; tools: string[] }[] = [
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
export const STACK_KEY: Record<string, string> = { PostgreSQL: "Postgresql" };

type ToolsProps = {
    eyebrow?: string;
    heading?: ReactNode;
    description?: ReactNode;
    /** Section band colour */
    bg?: string;
    className?: string;
};

function ToolTile({ name }: { name: string }) {
    const icon = STACKS[STACK_KEY[name] ?? name];
    if (!icon) return null;
    return (
        <li className="group relative">
            <span
                role="img"
                aria-label={name}
                title={name}
                className="flex h-11 w-11 items-center justify-center rounded-xl border-2.5 border-nb-ink bg-nb-paper text-nb-ink shadow-nb-xs transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:-rotate-6 [&_svg]:h-6 [&_svg]:w-6"
            >
                {icon}
            </span>
            {/* Hover label */}
            <span
                aria-hidden
                className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border-2 border-nb-ink bg-nb-ink px-2 py-0.5 text-xs font-bold text-nb-bg opacity-0 transition-opacity duration-150 group-hover:opacity-100"
            >
                {name}
            </span>
        </li>
    );
}

/** Compact bento of every tool, grouped by category. */
function Tools({
    eyebrow = "Toolbox",
    heading = (
        <>
            <Hl tone="purple">Tools</Hl> I&apos;ve worked with
        </>
    ),
    description = (
        <>
            The languages, frameworks, AI models and platforms I use to design, build and ship
            products, from the first prototype to production.
        </>
    ),
    bg = "bg-nb-peach",
    className = "mt-16 sm:mt-28",
}: ToolsProps) {
    return (
        <section className={`relative w-full border-y-3 border-nb-ink px-4 py-12 sm:py-20 lg:px-10 xl:px-20 ${bg} ${className}`}>
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                <Doodle kind="star" className="right-[5%] top-10 hidden w-12 md:block" color="text-nb-primary" rotate={12} />
                <Doodle kind="sparkle" className="bottom-10 left-[2%] hidden w-10 lg:block" color="text-nb-lime" delay={1.4} />
            </div>

            <SectionHeading align="left" eyebrow={eyebrow} tilt={2} className="relative z-10" description={description}>
                {heading}
            </SectionHeading>

            <div className="relative z-10 mt-12 grid gap-5 pb-2 pr-2 sm:grid-cols-2 lg:grid-cols-6">
                {CATEGORIES.map((cat, i) => (
                    <Reveal key={cat.name} index={i} className={`flex ${SPANS[cat.name] ?? "lg:col-span-2"}`}>
                        <div className={`nb-card nb-lift flex w-full flex-col p-5 sm:p-6 ${CARD_BGS[i % CARD_BGS.length]}`}>
                        <div className="flex items-start justify-between gap-3">
                            <h3 className="font-display text-2xl font-bold uppercase leading-none tracking-tight text-nb-ink">
                                {cat.name}
                            </h3>
                            <span className="nb-badge shrink-0">{cat.tools.length}</span>
                        </div>
                        <p className="mt-2 text-sm font-medium text-nb-ink/75">{cat.blurb}</p>
                        <ul className="mt-5 flex flex-wrap gap-2.5" aria-label={`${cat.name} tools`}>
                            {cat.tools.map((tool) => (
                                <ToolTile key={tool} name={tool} />
                            ))}
                        </ul>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}

export default Tools;
