"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon, X } from "@/app/_components/ui/icons";

// Shape shared by every slide, so the page never jumps between screenshots.
const STAGE_RATIO = 1900 / 860;

type SlideProps = {
    src: string;
    alt: string;
    priority: boolean;
    active: boolean;
    onOpen: () => void;
};

function Slide({ src, alt, priority, active, onOpen }: SlideProps) {
    // Fill the stage, unless the screenshot's shape is so different that filling would crop it badly.
    const [contain, setContain] = useState(false);

    return (
        <button
            type="button"
            onClick={onOpen}
            tabIndex={active ? 0 : -1}
            aria-label={`View larger: ${alt}`}
            className="relative aspect-[1900/860] w-full shrink-0 cursor-zoom-in snap-center snap-always focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-nb-primary"
        >
            <Image
                src={src}
                alt={alt}
                fill
                priority={priority}
                sizes="(min-width: 1280px) 1200px, 100vw"
                onLoad={(e) => {
                    const { naturalWidth, naturalHeight } = e.currentTarget;
                    const ratio = naturalWidth / naturalHeight;
                    setContain(Math.abs(ratio / STAGE_RATIO - 1) > 0.15);
                }}
                className={contain ? "object-contain" : "object-cover object-top"}
            />
        </button>
    );
}

type LightboxProps = {
    images: string[];
    index: number;
    name: string;
    onClose: () => void;
    onIndex: (i: number) => void;
};

function Lightbox({ images, index, name, onClose, onIndex }: LightboxProps) {
    const closeRef = useRef<HTMLButtonElement>(null);
    const count = images.length;
    const go = useCallback((step: number) => onIndex((index + step + count) % count), [index, count, onIndex]);

    useEffect(() => {
        closeRef.current?.focus();
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = prevOverflow;
        };
    }, []);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            else if (e.key === "ArrowRight") go(1);
            else if (e.key === "ArrowLeft") go(-1);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [go, onClose]);

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={`${name} screenshots`}
            className="fixed inset-0 z-[10001] flex flex-col bg-nb-ink/90 p-3 sm:p-6"
            onClick={onClose}
        >
            <div className="flex items-center justify-between gap-3" onClick={(e) => e.stopPropagation()}>
                <span className="nb-badge bg-nb-lime text-nb-ink">
                    {index + 1} / {count}
                </span>
                <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="nb-icon-btn">
                    <X className="h-4 w-4" />
                </button>
            </div>

            <div className="my-3 flex min-h-0 flex-1 items-center justify-center sm:my-5">
                <Image
                    key={images[index]}
                    src={images[index]}
                    alt={`${name} screenshot ${index + 1} of ${count}`}
                    width={1900}
                    height={860}
                    sizes="100vw"
                    onClick={(e) => e.stopPropagation()}
                    className="h-auto max-h-full w-auto max-w-full rounded-[var(--nb-radius-card)] border-3 border-nb-paper object-contain"
                />
            </div>

            {count > 1 && (
                <div className="flex items-center justify-center gap-3" onClick={(e) => e.stopPropagation()}>
                    <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot" className="nb-icon-btn">
                        <ChevronLeftIcon className="h-4 w-4" />
                    </button>
                    <div className="flex max-w-[60vw] gap-2 overflow-x-auto p-1">
                        {images.map((src, i) => (
                            <button
                                key={src}
                                type="button"
                                onClick={() => onIndex(i)}
                                aria-label={`Show screenshot ${i + 1}`}
                                aria-current={i === index}
                                className={`relative hidden h-10 w-16 shrink-0 overflow-hidden rounded-md border-2 sm:block ${
                                    i === index ? "border-nb-lime" : "border-nb-paper/40 opacity-60 hover:opacity-100"
                                }`}
                            >
                                <Image src={src} alt="" fill sizes="64px" className="object-cover object-top" />
                            </button>
                        ))}
                    </div>
                    <button type="button" onClick={() => go(1)} aria-label="Next screenshot" className="nb-icon-btn">
                        <ChevronRightIcon className="h-4 w-4" />
                    </button>
                </div>
            )}
        </div>
    );
}

type ShowcaseProps = {
    name: string;
    banner?: string | null;
    gallery: string[];
    // Rendered below the gallery (the case study card).
    children?: React.ReactNode;
};

export default function ProjectShowcase({ name, banner, gallery, children }: ShowcaseProps) {
    const images = Array.from(new Set([banner, ...gallery].filter(Boolean))) as string[];
    const count = images.length;
    const [index, setIndex] = useState(0);
    const [open, setOpen] = useState<number | null>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const thumbsRef = useRef<HTMLDivElement>(null);
    const lastTrigger = useRef<HTMLElement | null>(null);

    const show = useCallback((i: number, smooth = true) => {
        const track = trackRef.current;
        if (!track) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        track.scrollTo({ left: i * track.clientWidth, behavior: smooth && !reduced ? "smooth" : "instant" });
    }, []);

    // The scroll position is the source of truth, so swipes, arrows and thumbnails stay in sync.
    const onScroll = () => {
        const track = trackRef.current;
        if (track) setIndex(Math.round(track.scrollLeft / track.clientWidth));
    };

    // Keep the active thumbnail visible without moving the page itself.
    useEffect(() => {
        const list = thumbsRef.current;
        const thumb = list?.children[index] as HTMLElement | undefined;
        if (!list || !thumb) return;
        list.scrollTo({
            left: thumb.offsetLeft - (list.clientWidth - thumb.clientWidth) / 2,
            top: thumb.offsetTop - (list.clientHeight - thumb.clientHeight) / 2,
        });
    }, [index]);

    const openAt = (i: number) => {
        lastTrigger.current = document.activeElement as HTMLElement;
        setOpen(i);
    };
    const close = useCallback(() => {
        // Leave the gallery on the screenshot that was last viewed.
        if (open !== null) show(open, false);
        setOpen(null);
        lastTrigger.current?.focus({ preventScroll: true });
    }, [open, show]);

    return (
        <>
            {count > 0 && (
                <section aria-label={`${name} screenshots`}>
                    <div className="flex flex-col gap-3 lg:flex-row lg:gap-5">
                        <div className="min-w-0 flex-1 overflow-hidden rounded-[var(--nb-radius-card)] border-3 border-nb-ink bg-nb-ink">
                            <div
                                ref={trackRef}
                                onScroll={onScroll}
                                className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                            >
                                {images.map((src, i) => (
                                    <Slide
                                        key={src}
                                        src={src}
                                        alt={`${name} screenshot ${i + 1} of ${count}`}
                                        priority={i === 0}
                                        active={i === index}
                                        onOpen={() => openAt(i)}
                                    />
                                ))}
                            </div>
                        </div>

                        {count > 1 && (
                            // On desktop the list is absolute, so the main image alone sets the row height.
                            <div className="relative lg:w-36 lg:shrink-0">
                                <div
                                    ref={thumbsRef}
                                    data-lenis-prevent={count > 7 ? "" : undefined}
                                    className="relative flex gap-2.5 overflow-auto [scrollbar-width:none] lg:absolute lg:inset-0 lg:flex-col [&::-webkit-scrollbar]:hidden"
                                >
                                    {images.map((src, i) => (
                                        <button
                                            key={src}
                                            type="button"
                                            onClick={() => show(i)}
                                            aria-label={`Show screenshot ${i + 1}`}
                                            aria-current={i === index}
                                            className={`relative aspect-[1900/860] w-24 shrink-0 overflow-hidden rounded-lg border-3 transition-[opacity,border-color] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-nb-primary sm:w-32 lg:w-full ${
                                                i === index
                                                    ? "border-nb-primary"
                                                    : "border-nb-ink/20 opacity-60 hover:border-nb-ink hover:opacity-100"
                                            }`}
                                        >
                                            <Image src={src} alt="" fill sizes="144px" className="object-cover object-top" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {count > 1 && (
                        <div className="mt-4 flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => show((index - 1 + count) % count)}
                                aria-label="Previous screenshot"
                                className="nb-icon-btn"
                            >
                                <ChevronLeftIcon className="h-4 w-4" />
                            </button>
                            <button
                                type="button"
                                onClick={() => show((index + 1) % count)}
                                aria-label="Next screenshot"
                                className="nb-icon-btn"
                            >
                                <ChevronRightIcon className="h-4 w-4" />
                            </button>
                            <p className="text-sm font-semibold tabular-nums text-nb-ink/70" aria-live="polite">
                                {index + 1} / {count}
                            </p>
                        </div>
                    )}
                </section>
            )}

            <div className={count > 0 ? "mt-8 sm:mt-10" : ""}>{children}</div>

            {open !== null && (
                <Lightbox images={images} index={open} name={name} onClose={close} onIndex={setOpen} />
            )}
        </>
    );
}
