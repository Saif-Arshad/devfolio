import { createClient } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";
import { Project } from "./project";

// Tag used to clear the cached project data after an edit in the dashboard.
export const PROJECTS_CACHE_TAG = "projects";

// Fallback refresh interval in seconds, in case a revalidation call is missed.
const REVALIDATE_SECONDS = 60 * 60;

// Cookie-free client so the result can be cached and shared across visitors.
// Uses the public key, so RLS only returns published projects.
const publicClient = () =>
    createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
        { auth: { persistSession: false } }
    );

export const getPublishedProjects = unstable_cache(
    async (): Promise<Project[]> => {
        const { data, error } = await publicClient()
            .from("projects")
            .select("*")
            .eq("is_publish", true)
            .order("created_at", { ascending: false });
        if (error) throw error;
        return (data || []) as Project[];
    },
    ["published-projects"],
    { tags: [PROJECTS_CACHE_TAG], revalidate: REVALIDATE_SECONDS }
);

export async function getProjectBySlug(slug: string) {
    const projects = await getPublishedProjects();
    return projects.find((p) => p.slug === slug) ?? null;
}

export async function getFeaturedProjects() {
    const projects = await getPublishedProjects();
    return projects.filter((p) => p.is_featured);
}
