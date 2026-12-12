"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
    children: ReactNode;
    className?: string;
    /** Position in a list; adds a small stagger */
    index?: number;
    as?: "div" | "li" | "article" | "section";
};

/**
 * Slide-up + fade on first scroll into view. Renders a plain element when
 * the user prefers reduced motion. Transform only, so no layout shift.
 */
export function Reveal({ children, className, index = 0, as = "div" }: RevealProps) {
    const reduce = useReducedMotion();

    if (reduce) {
        const Tag = as;
        return <Tag className={className}>{children}</Tag>;
    }

    const MotionTag = motion[as];
    return (
        <MotionTag
            className={className}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </MotionTag>
    );
}

export default Reveal;
