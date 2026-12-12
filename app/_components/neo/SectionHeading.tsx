import type { ReactNode } from "react";
import { cn } from "@/app/_lib/utils";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
    /** Short sticker label shown above the heading */
    eyebrow?: string;
    /** Heading content; wrap one word in <Hl> to highlight it */
    children: ReactNode;
    /** Optional supporting paragraph under the heading */
    description?: ReactNode;
    align?: "left" | "center";
    /** Sticker tilt in degrees (-3..3) */
    tilt?: number;
    as?: "h1" | "h2" | "h3";
    className?: string;
    headingClassName?: string;
};

/** Highlighted word inside a heading. */
export function Hl({ children, tone = "green" }: { children: ReactNode; tone?: "green" | "purple" }) {
    return <span className={tone === "green" ? "nb-hl-green" : "nb-hl-purple"}>{children}</span>;
}

/** Black sticker label, slightly rotated with an offset shadow. */
export function Sticker({ children, tilt = -3, className }: { children: ReactNode; tilt?: number; className?: string }) {
    return (
        <span className={cn("nb-sticker", className)} style={{ ["--nb-tilt" as string]: `${tilt}deg` }}>
            {children}
        </span>
    );
}

export function SectionHeading({
    eyebrow,
    children,
    description,
    align = "center",
    tilt = -3,
    as = "h2",
    className,
    headingClassName,
}: SectionHeadingProps) {
    const Tag = as;
    return (
        <Reveal className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl text-left", className)}>
            {eyebrow && <Sticker tilt={tilt}>{eyebrow}</Sticker>}
            <Tag
                className={cn(
                    "nb-display mt-5 text-[2.5rem] sm:text-6xl lg:text-7xl",
                    headingClassName,
                )}
            >
                {children}
            </Tag>
            {description && (
                <p className={cn("mt-5 text-base text-nb-ink/80 sm:text-lg", align === "center" && "mx-auto max-w-2xl")}>
                    {description}
                </p>
            )}
        </Reveal>
    );
}

export default SectionHeading;
