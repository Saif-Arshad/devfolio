import type { CSSProperties } from "react";
import { cn } from "@/app/_lib/utils";

type Kind = "sparkle" | "star" | "squiggle" | "circle";

type DoodleProps = {
    kind: Kind;
    /** Tailwind positioning/size classes, e.g. "top-6 right-8 w-10" */
    className?: string;
    /** Tailwind text color class; the doodle strokes/fills with currentColor */
    color?: string;
    /** Base rotation in degrees */
    rotate?: number;
    /** "float" bobs gently, "spin" rotates slowly, "none" stays still */
    motion?: "float" | "spin" | "none";
    /** Animation delay in seconds so neighbours don't move in sync */
    delay?: number;
};

const paths: Record<Kind, JSX.Element> = {
    // 4-point sparkle, slightly wobbly like a pen sketch
    sparkle: (
        <path
            d="M24 3c1.2 8.6 3.4 13.6 6.6 16.6 3.1 2.9 8.2 4.5 15.4 5.4-7.4 1-12.4 2.8-15.4 5.8-3 3-4.9 8.2-6.6 16.2-1.4-8-3.4-13.1-6.5-16.1C14.4 27.9 9.3 26 2 25c7.3-.9 12.4-2.6 15.5-5.6C20.6 16.4 22.7 11.4 24 3Z"
            fill="currentColor"
            stroke="var(--nb-ink)"
            strokeWidth="2.5"
            strokeLinejoin="round"
        />
    ),
    // Outlined 5-point star
    star: (
        <path
            d="M24 4.5l5.6 12.3 13.4 1.4-10.1 9 2.9 13.2L24 33.6l-11.8 6.8 2.9-13.2-10.1-9 13.4-1.4L24 4.5Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinejoin="round"
        />
    ),
    squiggle: (
        <path
            d="M3 28c5-9 9-9 12 0s7 9 11 0 8-9 11 0 7 9 9 2"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    ),
    circle: (
        <path
            d="M24 6c10 0 18 7 18 17.5S34.5 42 23.5 42 6 34.5 6.5 23.5C7 13 14.5 6.8 26 7.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
        />
    ),
};

/**
 * Hand-drawn style decoration. Purely visual: absolutely positioned,
 * hidden from assistive tech, never intercepts pointer events.
 * Place inside a `relative` parent (ideally one with overflow-hidden/clip).
 */
export function Doodle({
    kind,
    className,
    color = "text-nb-primary",
    rotate = 0,
    motion = "float",
    delay = 0,
}: DoodleProps) {
    const style = {
        "--nb-rot": `${rotate}deg`,
        transform: `rotate(${rotate}deg)`,
        animationDelay: `${delay}s`,
    } as CSSProperties;

    return (
        <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 48 48"
            className={cn(
                "nb-doodle h-auto opacity-70",
                motion === "float" && "animate-nb-float",
                motion === "spin" && "animate-nb-spin",
                color,
                className,
            )}
            style={style}
        >
            {paths[kind]}
        </svg>
    );
}

export default Doodle;
