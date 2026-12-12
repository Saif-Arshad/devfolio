"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/app/_lib/utils";

type BrandMarkProps = {
    className?: string;
    /** Accessible name. Leave empty when the parent (e.g. a Home link) already has one. */
    title?: string;
    /**
     * full: pop-in on load + idle wiggle + shake on hover + press on click
     * hover: only the hover shake / press (for dense UI like the dashboard)
     * none: static
     */
    animate?: "full" | "hover" | "none";
};

/**
 * Sticker "S" logo: a purple rounded tile with an ink border and a hard
 * offset shadow, tilted -6deg, with a cream S. Motion lives in globals.css
 * (.nb-brand*) and is switched off for prefers-reduced-motion.
 */
export function BrandMark({ className, title, animate = "full" }: BrandMarkProps) {
    const ref = useRef<SVGSVGElement>(null);

    // Idle: shake at random moments (every 3–9s) instead of on a fixed loop.
    useEffect(() => {
        const el = ref.current;
        if (!el || animate !== "full") return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let timer: ReturnType<typeof setTimeout>;
        const schedule = () => {
            timer = setTimeout(() => {
                el.classList.add("nb-brand--shaking");
                timer = setTimeout(() => {
                    el.classList.remove("nb-brand--shaking");
                    schedule();
                }, 560);
            }, 3000 + Math.random() * 6000);
        };
        schedule();
        return () => clearTimeout(timer);
    }, [animate]);

    return (
        <svg
            ref={ref}
            viewBox="0 0 256 256"
            xmlns="http://www.w3.org/2000/svg"
            role={title ? "img" : undefined}
            aria-hidden={title ? undefined : true}
            focusable="false"
            className={cn(
                "nb-brand shrink-0 overflow-visible",
                animate === "full" && "nb-brand--full",
                animate !== "none" && "nb-brand--interactive",
                className,
            )}
        >
            {title && <title>{title}</title>}
            <g transform="rotate(-6 128 128)">
                <g className="nb-brand-shake">
                    {/* hard shadow */}
                    <rect x="46" y="46" width="176" height="176" rx="44" fill="var(--nb-ink, #1C1C0F)" />
                    {/* face: tile + S, pressed into the shadow on click */}
                    <g className="nb-brand-face">
                        <rect
                            x="34"
                            y="34"
                            width="176"
                            height="176"
                            rx="44"
                            fill="var(--nb-primary, #966EC7)"
                            stroke="var(--nb-ink, #1C1C0F)"
                            strokeWidth="12"
                        />
                        <path
                            d="M154 88C148 76 137 70 121 70C101 70 88 80 88 96C88 112 102 117 122 122C142 127 156 133 156 150C156 166 142 175 122 175C104 175 92 169 86 156"
                            fill="none"
                            stroke="var(--nb-bg, #FDFAE4)"
                            strokeWidth="28"
                            strokeLinecap="round"
                        />
                    </g>
                </g>
            </g>
        </svg>
    );
}

export default BrandMark;
