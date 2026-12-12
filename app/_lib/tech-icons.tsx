import { Code2 } from "lucide-react";
import { BsRobot } from "react-icons/bs";
import {
    SiChakraui,
    SiClerk,
    SiCss3,
    SiEjs,
    SiExpress,
    SiFramer,
    SiGooglegemini,
    SiGreensock,
    SiHtml5,
    SiJavascript,
    SiMongodb,
    SiNextdotjs,
    SiNextui,
    SiNodedotjs,
    SiOpenai,
    SiPrisma,
    SiReact,
    SiRedis,
    SiRedux,
    SiResend,
    SiSass,
    SiShadcnui,
    SiSocketdotio,
    SiStripe,
    SiStyledcomponents,
    SiSupabase,
    SiTailwindcss,
    SiThreedotjs,
    SiTypescript,
    SiVercel,
} from "react-icons/si";
import type { IconType } from "react-icons";

// Small brand icons for tech chips, keyed by the tech names stored in the database.
const TECH_ICONS: Record<string, { Icon: IconType; className: string }> = {
    "Next Js": { Icon: SiNextdotjs, className: "text-white" },
    "React Js": { Icon: SiReact, className: "text-sky-400" },
    "React Konva": { Icon: SiReact, className: "text-sky-400" },
    "Node Js": { Icon: SiNodedotjs, className: "text-green-500" },
    "Tailwind Css": { Icon: SiTailwindcss, className: "text-cyan-300" },
    TailwindCSS: { Icon: SiTailwindcss, className: "text-cyan-300" },
    TypeScript: { Icon: SiTypescript, className: "text-blue-400" },
    JavaScript: { Icon: SiJavascript, className: "text-yellow-400" },
    HTML: { Icon: SiHtml5, className: "text-orange-500" },
    CSS: { Icon: SiCss3, className: "text-blue-400" },
    Css: { Icon: SiCss3, className: "text-blue-400" },
    SCSS: { Icon: SiSass, className: "text-pink-400" },
    MongoDB: { Icon: SiMongodb, className: "text-green-500" },
    Redis: { Icon: SiRedis, className: "text-red-500" },
    Express: { Icon: SiExpress, className: "text-neutral-200" },
    Prisma: { Icon: SiPrisma, className: "text-teal-300" },
    Supabase: { Icon: SiSupabase, className: "text-emerald-400" },
    Redux: { Icon: SiRedux, className: "text-purple-400" },
    "Styled Components": { Icon: SiStyledcomponents, className: "text-pink-400" },
    "Three.js": { Icon: SiThreedotjs, className: "text-white" },
    "shadcn/ui": { Icon: SiShadcnui, className: "text-white" },
    "Framer Motion": { Icon: SiFramer, className: "text-pink-400" },
    NextUI: { Icon: SiNextui, className: "text-white" },
    NextAuth: { Icon: SiNextdotjs, className: "text-white" },
    "Chakra UI": { Icon: SiChakraui, className: "text-teal-300" },
    Socket: { Icon: SiSocketdotio, className: "text-white" },
    Clerk: { Icon: SiClerk, className: "text-violet-400" },
    EJS: { Icon: SiEjs, className: "text-lime-400" },
    GSAP: { Icon: SiGreensock, className: "text-lime-400" },
    Stripe: { Icon: SiStripe, className: "text-indigo-400" },
    OpenAI: { Icon: SiOpenai, className: "text-white" },
    "Gemini API": { Icon: SiGooglegemini, className: "text-blue-300" },
    Resend: { Icon: SiResend, className: "text-white" },
    Vercel: { Icon: SiVercel, className: "text-white" },
    AI: { Icon: BsRobot, className: "text-rose-400" },
};

export function TechIcon({ tech }: { tech: string }) {
    const entry = TECH_ICONS[tech];
    if (!entry) return <Code2 aria-hidden className="h-3.5 w-3.5 text-primaryColor" />;
    const { Icon, className } = entry;
    return <Icon aria-hidden size={14} className={className} />;
}
