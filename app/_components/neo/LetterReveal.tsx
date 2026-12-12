"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/app/_lib/utils";

type LetterRevealProps = {
    text: string;
    className?: string;
    /** Seconds between letters */
    stagger?: number;
    /** Seconds before the first letter */
    delay?: number;
    as?: "h1" | "h2" | "span";
    /** Optional class per word index, e.g. { 1: "nb-hl-green" } */
    wordClassName?: Record<number, string>;
};

/**
 * Splits a headline into letters that pop in from scale 0.3 / opacity 0
 * with a springy ease. Words never break mid-word; screen readers get the
 * plain text through aria-label.
 */
export function LetterReveal({
    text,
    className,
    stagger = 0.05,
    delay = 0.1,
    as = "h1",
    wordClassName = {},
}: LetterRevealProps) {
    const reduce = useReducedMotion();
    const Tag = as;
    const words = text.trim().split(/\s+/);
    let index = 0;

    return (
        <Tag aria-label={text.trim()} className={cn("flex flex-wrap gap-x-[0.25em]", className)}>
            {words.map((word, w) => (
                <span key={`${word}-${w}`} aria-hidden="true" className={cn("inline-flex whitespace-nowrap", wordClassName[w])}>
                    {Array.from(word).map((char) => {
                        const i = index++;
                        return reduce ? (
                            <span key={i} className="inline-block">
                                {char}
                            </span>
                        ) : (
                            <motion.span
                                key={i}
                                className="inline-block origin-bottom will-change-transform"
                                initial={{ opacity: 0, scale: 0.3, y: 12 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{
                                    delay: delay + i * stagger,
                                    type: "spring",
                                    stiffness: 420,
                                    damping: 14,
                                    mass: 0.7,
                                }}
                            >
                                {char}
                            </motion.span>
                        );
                    })}
                </span>
            ))}
        </Tag>
    );
}

export default LetterReveal;
