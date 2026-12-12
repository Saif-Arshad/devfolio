export type Project = {
    id: string;
    created_at: string;
    name: string;
    slug: string;
    description: string | null;
    role: string | null;
    category: string | null;
    problem: string | null;
    approach: string | null;
    outcome: string | null;
    features: string[];
    tags: string[];
    tech: string[];
    banner: string | null;
    gallery: string[];
    github_url: string | null;
    live_url: string | null;
    is_featured: boolean;
    is_publish: boolean;
};

// Display names for the tech keys stored in the database (keys match STACKS).
const TECH_LABELS: Record<string, string> = {
    "Next Js": "Next.js",
    "React Js": "React",
    "Node Js": "Node.js",
    "Nuxt Js": "Nuxt.js",
    "Tailwind Css": "Tailwind CSS",
    TailwindCSS: "Tailwind CSS",
    Postgresql: "PostgreSQL",
    Socket: "Socket.io",
    AppWrite: "Appwrite",
};

export const techLabel = (tech: string) => TECH_LABELS[tech] ?? tech;
