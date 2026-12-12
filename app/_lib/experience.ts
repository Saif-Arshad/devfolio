export type Experience = {
    title: string;
    company: string;
    description: string[];
    date: string;
    location: string;
    logo: string;
};

export const EXPERIENCES: Experience[] = [
    {
        title: "Full Stack AI Engineer",
        company: "DevConst",
        logo: "/company/devconst.avif",
        description: [
            "Promoted to Full Stack AI Engineer in 06/2026 after joining as an AI Backend Developer; now own AI-powered features end to end, from backend services and LLM integrations to the frontend.",
            "Designed and developed scalable backend services in Node.js and Express to support AI-powered application workflows.",
            "Integrated MongoDB for managing structured and unstructured data used in AI features, prompts, and model responses.",
            "Built and optimized REST APIs for consuming and orchestrating third-party AI services (LLMs, vision APIs, and automation tools)."
        ],
        date: "07/2025 – Present",
        location: "Islamabad, Pakistan"
    },
    {
        title: "MERN Developer",
        company: "Fuziondev",
        logo: "/company/fuzion_dev.png",
        description: [
            "Built and maintained multiple full-stack web applications using React, Next.js, Node.js, and MongoDB.",
            "Optimized Next.js apps for performance, SEO, and scalability, improving load times and user experience.",
            "Implemented TypeScript across frontend and backend for better maintainability and type safety.",
            "Developed serverless APIs using AWS Lambda and API Gateway."
        ],
        date: "11/2024 – 06/2025",
        location: "Faisalabad, Pakistan"
    },
    {
        title: "MERN Developer",
        company: "Devshine",
        logo: "/company/devshine_logo.jpeg",
        description: [
            "Developed RESTful backend services and integrated MongoDB for data persistence.",
            "Delivered features on time by actively participating in Agile ceremonies.",
            "Enhanced API reliability and frontend-backend data synchronization."
        ],
        date: "06/2024 – 10/2024",
        location: "Faisalabad, Pakistan"
    },
    {
        title: "MERN Stack Developer",
        company: "Devontix Solutions",
        logo: "/company/devontix.jpg",
        description: [
            "Contributed to the development of a large-scale Saudi Stadium web platform.",
            "Built an admin dashboard focused on usability and operational efficiency.",
            "Improved workflow automation, reducing manual admin tasks."
        ],
        date: "12/2023 – 05/2024",
        location: "Faisalabad, Pakistan"
    },
    {
        title: "MERN Stack Intern",
        company: "Weversity",
        logo: "/company/weversity.png",
        description: [
            "Maintained and optimized the Weversity.org platform.",
            "Assisted senior engineers in implementing new features and performance improvements.",
            "Mentored junior students on web development best practices.",
            "Gained hands-on experience with production-level MERN applications."
        ],
        date: "03/2022 – 06/2022",
        location: "Faisalabad, Pakistan"
    }
];

export type Education = {
    degree: string;
    institution: string;
    duration: string;
    logo: string;
};

export const EDUCATION: Education[] = [
    {
        degree: "Bachelor in Computer Science",
        institution: "GC University Faisalabad",
        duration: "2022 — 2026",
        logo: "/GC.png",
    },
    {
        degree: "Intermediate in Computer Science",
        institution: "Dhariwal College",
        duration: "2020 — 2022",
        logo: "/dhariwal.jpg",
    },
    {
        degree: "Secondary School Certificate (SSC) in Computer Science",
        institution: "Dhariwal College",
        duration: "2018 — 2020",
        logo: "/dhariwal.jpg",
    },
];

// Logos drawn in white on a transparent background need a dark tile to be visible.
const LIGHT_LOGOS = new Set(["/company/fuzion_dev.png"]);

/** Background class for a company-logo tile, so white logos stay visible. */
export const logoTileBg = (src: string) => (LIGHT_LOGOS.has(src) ? "bg-nb-ink" : "bg-nb-paper");
