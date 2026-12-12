// Applies scripts/project-case-studies.json to the Supabase `projects` table.
// Requires migration 0002_project_case_study.sql to be run first.
// Usage: node scripts/update-projects.mjs
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createClient } from "@supabase/supabase-js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const env = Object.fromEntries(
    fs
        .readFileSync(path.join(root, ".env.local"), "utf8")
        .split(/\r?\n/)
        .filter((line) => line.includes("=") && !line.trim().startsWith("#"))
        .map((line) => {
            const i = line.indexOf("=");
            return [line.slice(0, i).trim(), line.slice(i + 1).trim().replace(/^["']|["']$/g, "")];
        })
);

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);
const projects = JSON.parse(
    fs.readFileSync(path.join(root, "scripts", "project-case-studies.json"), "utf8")
);

let failed = 0;
for (const { slug, ...fields } of projects) {
    const { data, error } = await supabase
        .from("projects")
        .update(fields)
        .eq("slug", slug)
        .select("id");
    if (error || !data?.length) {
        failed++;
        console.error(`x ${slug}: ${error?.message ?? "no matching row"}`);
    } else {
        console.log(`ok ${slug}`);
    }
}

// Clean up placeholder GitHub URLs left in old rows.
await supabase.from("projects").update({ github_url: null }).in("github_url", ["", "\\"]);

console.log(`\n${projects.length - failed}/${projects.length} projects updated`);
process.exit(failed ? 1 : 0);
