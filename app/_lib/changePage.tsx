"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import NextTopLoader from "nextjs-toploader";
import { BrandMark } from "../_components/neo/BrandMark";
import { Doodle } from "../_components/neo/Doodles";

type DoodleKind = "sparkle" | "star" | "squiggle" | "circle";

const SPRING = [0.34, 1.56, 0.64, 1] as const;
const SLIDE = [0.76, 0, 0.24, 1] as const;

// Doodles that pop in around the logo: [kind, position/size classes, color, rotate, delay]
const LOADER_DOODLES: Array<[DoodleKind, string, string, number, number]> = [
    ["sparkle", "left-[12%] top-[16%] w-12 sm:w-16", "text-nb-lime", -10, 0.15],
    ["star", "right-[14%] top-[20%] w-10 sm:w-14", "text-nb-primary", 12, 0.25],
    ["squiggle", "bottom-[18%] left-[16%] w-16 sm:w-24", "text-nb-pop", -6, 0.35],
    ["circle", "bottom-[16%] right-[12%] w-14 sm:w-20", "text-nb-green", 0, 0.3],
    ["sparkle", "right-[30%] bottom-[30%] hidden w-8 sm:block", "text-nb-pink", 18, 0.45],
];

const Loading = () => {
    const reduce = useReducedMotion();

    return (
        <motion.div
            role="status"
            aria-label="Loading"
            className="fixed inset-0 z-[100000]"
            initial={{ opacity: 1 }}
            exit={reduce ? { opacity: 0, transition: { duration: 0.2 } } : { opacity: 1, transition: { duration: 0.75 } }}
        >
            {/* Purple under-layer: trails the main panel on exit for a stacked-sticker wipe */}
            <motion.div
                aria-hidden
                className="absolute inset-0 border-b-3 border-nb-ink bg-nb-primary"
                exit={reduce ? undefined : { y: "-100%", transition: { duration: 0.6, ease: SLIDE, delay: 0.12 } }}
            />

            {/* Main cream panel */}
            <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden border-b-3 border-nb-ink bg-nb-bg"
                exit={reduce ? undefined : { y: "-100%", transition: { duration: 0.6, ease: SLIDE } }}
            >
                {LOADER_DOODLES.map(([kind, cls, color, rotate, delay], i) => (
                    <motion.div
                        key={i}
                        aria-hidden
                        className={`absolute ${cls}`}
                        initial={reduce ? false : { scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5, delay, ease: SPRING }}
                    >
                        <Doodle kind={kind} className="relative w-full" color={color} rotate={rotate} delay={i * 0.4} />
                    </motion.div>
                ))}

                {/* Logo sticker (pops in + wiggles via .nb-brand) */}
                <BrandMark className="relative z-10 h-36 w-36 sm:h-[188px] sm:w-[188px]" />

                {/* Chunky progress bar */}
                <div className="relative z-10 mt-10 h-6 w-56 overflow-hidden rounded-full border-3 border-nb-ink bg-nb-paper shadow-nb-sm sm:w-72">
                    <motion.div
                        className="h-full origin-left rounded-full border-r-3 border-nb-ink bg-nb-primary"
                        initial={reduce ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1], delay: 0.1 }}
                    />
                </div>
            </motion.div>
        </motion.div>
    );
};

export const PageTransition = ({ children }: any) => {
    const [isFirstLoad, setIsFirstLoad] = useState(true);
    const [isAnimating, setIsAnimating] = useState(false);
    const [showContent, setShowContent] = useState(false);

    useEffect(() => {
        if (isFirstLoad) {
            setIsAnimating(true);
            setShowContent(false);

            const timeout = setTimeout(() => {
                setIsAnimating(false);
                setShowContent(true);
                setIsFirstLoad(false);
            }, 1000);

            return () => clearTimeout(timeout);
        } else {
            setShowContent(true);
        }
    }, [isFirstLoad]);

    return (
        <>
            <AnimatePresence>
                {isAnimating && <Loading />}
            </AnimatePresence>
            <NextTopLoader
                color="#966EC7"
                height={4}
                zIndex={1000000}
                showSpinner={false}
            />
            {showContent && (
                <div
                    className={`relative ${isAnimating ? "pointer-events-none" : "pointer-events-auto"
                        }`}
                >
                    {children}
                </div>
            )}
        </>
    );
};
