"use client";
import { cn } from "@/app/_lib/utils";
import { motion, useScroll, useSpring } from "framer-motion";

interface ScrollProgressProps {
    className?: string;
}

export function ScrollProgress({ className }: ScrollProgressProps) {
    const { scrollYProgress } = useScroll();

    const scaleX = useSpring(scrollYProgress, {
        stiffness: 200,
        damping: 50,
        restDelta: 0.001,
    });

    return (
        <motion.div
            className={cn(
                "fixed inset-x-0 top-0 z-[1000] h-1.5 origin-left border-b-2 border-nb-ink bg-nb-primary",
                className,
            )}
            style={{
                scaleX,
            }}
        />
    );
}
