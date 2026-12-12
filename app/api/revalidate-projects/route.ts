import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { PROJECTS_CACHE_TAG } from "@/app/_lib/projects-data";

// Clears the cached project data. Called by the dashboard after a project changes.
export async function POST() {
    const supabase = createClient(cookies());
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    revalidateTag(PROJECTS_CACHE_TAG);
    return NextResponse.json({ revalidated: true });
}
