import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/app/_components/ui/icons";
import { cn } from "@/app/_lib/utils";

export const ARTICLE_CARD_BGS = ["bg-nb-mint", "bg-nb-peach", "bg-nb-pink", "bg-nb-lime", "bg-nb-lavender"];

type ArticleCardProps = {
    href: string;
    title: string;
    image?: string | null;
    tags?: string[] | null;
    /** ISO date string */
    date?: string | null;
    excerpt?: string | null;
    /** Pastel background class, e.g. from ARTICLE_CARD_BGS */
    bg?: string;
    /** Title size: "md" for 3-up grids, "lg" for 2-up grids */
    size?: "md" | "lg";
};

const shortDate = (date: string) =>
    new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric" }).format(new Date(date));

/**
 * Magazine-sticker article card. The whole card is one link; border, hard
 * shadow and hover lift need ~10px of free space around it (parents must not
 * clip it flush).
 */
export function ArticleCard({ href, title, image, tags, date, excerpt, bg = ARTICLE_CARD_BGS[0], size = "md" }: ArticleCardProps) {
    const [firstTag, ...restTags] = tags ?? [];

    return (
        <Link
            href={href}
            className={cn(
                "nb-card nb-lift group flex h-full w-full flex-col p-4 text-nb-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-nb-primary focus-visible:ring-offset-4 focus-visible:ring-offset-nb-bg sm:p-5",
                bg,
            )}
        >
            {/* Image frame with the first tag stuck over its corner */}
            <div className="relative">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border-3 border-nb-ink bg-nb-paper">
                    {image && (
                        <Image
                            alt={title}
                            src={image}
                            fill
                            sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                    )}
                </div>
                {firstTag && (
                    <span className="nb-badge absolute -left-2 -top-3 z-10 max-w-[80%] -rotate-3 truncate capitalize shadow-nb-sm">
                        {firstTag}
                    </span>
                )}
            </div>

            {/* Meta: date chip + any further tags */}
            {(date || restTags.length > 0) && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                    {date && (
                        <time dateTime={date} className="nb-chip px-2.5 py-0.5 text-xs">
                            {shortDate(date)}
                        </time>
                    )}
                    {restTags.map((tag) => (
                        <span key={tag} className="rounded-md border-2 border-nb-ink bg-nb-paper px-2 py-0.5 text-xs font-semibold capitalize">
                            {tag}
                        </span>
                    ))}
                </div>
            )}

            {/* Title with a purple bar that grows on hover */}
            <h3
                className={cn(
                    "mt-3 line-clamp-2 font-display font-bold uppercase leading-[1.05] tracking-tight",
                    size === "lg" ? "text-2xl sm:text-[1.7rem]" : "text-xl sm:text-2xl",
                )}
            >
                {title}
            </h3>
            <span
                aria-hidden
                className="mt-2 block h-1.5 w-12 rounded-full border-2 border-nb-ink bg-nb-primary transition-[width] duration-300 group-hover:w-full motion-reduce:transition-none"
            />

            {excerpt && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-nb-ink/80">{excerpt}</p>}

            {/* Footer pinned to the bottom */}
            <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                <div className="flex min-w-0 items-center gap-2">
                    <Image
                        src="/images/icon.jpg"
                        alt="Author Avatar"
                        height={72}
                        width={72}
                        className="h-9 w-9 shrink-0 rounded-full border-2.5 border-nb-ink object-cover"
                    />
                    <p className="truncate text-sm font-bold">Saif Ur Rehman</p>
                </div>
                <span
                    aria-hidden
                    className="nb-icon-btn transition-transform duration-300 group-hover:rotate-45 group-hover:bg-nb-primary group-hover:text-white motion-reduce:transition-none"
                >
                    <ArrowUpRight className="h-5 w-5" />
                </span>
            </div>
        </Link>
    );
}

/** Loading placeholder matching ArticleCard's shape. */
export function ArticleCardSkeleton({ bg = "bg-nb-lavender" }: { bg?: string }) {
    return (
        <div role="status" className={cn("nb-card flex h-full w-full animate-pulse flex-col p-4 motion-reduce:animate-none sm:p-5", bg)}>
            <div className="aspect-[16/10] w-full rounded-xl border-3 border-nb-ink bg-nb-paper/70" />
            <div className="mt-4 h-5 w-24 rounded-full border-2 border-nb-ink bg-nb-paper/70" />
            <div className="mt-4 h-6 w-11/12 rounded-md bg-nb-ink/15" />
            <div className="mt-2 h-6 w-2/3 rounded-md bg-nb-ink/15" />
            <div className="mt-auto flex items-center justify-between pt-6">
                <div className="flex items-center gap-2">
                    <div className="h-9 w-9 rounded-full border-2.5 border-nb-ink bg-nb-paper/70" />
                    <div className="h-4 w-24 rounded-md bg-nb-ink/15" />
                </div>
                <div className="h-10 w-10 rounded-full border-3 border-nb-ink bg-nb-paper/70" />
            </div>
            <span className="sr-only">Loading...</span>
        </div>
    );
}

export default ArticleCard;
