"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon, X } from "@/app/_components/ui/icons";

type FrameProps = {
    src: string;
    alt: string;
    url?: string | null;
    priority?: boolean;
    sizes: string;
    onOpen: () => void;
};

const hostOf = (url?: string | null) => {
    if (!url) return null;
    try {
        return new URL(url).host.replace(/^www\./, "");
    } catch {
        return null;
    }
};

// A screenshot shown inside a flat, neo-brutalist browser window.
export function BrowserFrame({ src, alt, url, priority, sizes, onOpen }: FrameProps) {
    const host = hostOf(url);

    return (
        <button
            type="button"
            onClick={onOpen}
            aria-label={`View larger: ${alt}`}
            className="group block w-full overflow-hidden rounded-[var(--nb-radius-card)] border-3 border-nb-ink bg-nb-paper text-left shadow-nb transition-[transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-nb-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nb-primary motion-reduce:transition-none motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0"
        >
            <span className="flex items-center gap-3 border-b-3 border-nb-ink bg-nb-bg px-3 py-2 sm:px-4">
                <span className="flex shrink-0 gap-1.5" aria-hidden="true">
                    <span className="h-3 w-3 rounded-full border-2 border-nb-ink bg-nb-pink" />
                    <span className="h-3 w-3 rounded-full border-2 border-nb-ink bg-nb-peach" />
                    <span className="h-3 w-3 rounded-full border-2 border-nb-ink bg-nb-lime" />
                </span>
                {host && (
                    <span className="min-w-0 truncate rounded-full border-2 border-nb-ink bg-nb-paper px-3 py-0.5 text-[11px] font-semibold text-nb-ink/80 sm:text-xs">
                        {host}
                    </span>
                )}
            </span>
            {/* Natural size: the whole screenshot is always visible, whatever its shape. */}
            <span className="block w-full overflow-hidden bg-nb-ink">
                <Image
                    src={src}
                    alt={alt}
                    width={1900}
                    height={860}
                    sizes={sizes}
                    priority={priority}
                    className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
            </span>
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

// Mat colours cycled behind gallery tiles.
const MATS = ["bg-nb-mint", "bg-nb-peach", "bg-nb-lavender", "bg-nb-pink", "bg-nb-lime"];

type ShowcaseProps = {
    name: string;
    url?: string | null;
    banner?: string | null;
    gallery: string[];
    // Rendered between the hero and the gallery (the case study card).
    children?: React.ReactNode;
};

export default function ProjectShowcase({ name, url, banner, gallery, children }: ShowcaseProps) {
    const images = [banner, ...gallery].filter(Boolean) as string[];
    const screens = banner ? images.slice(1) : images;
    const offset = banner ? 1 : 0;
    const [open, setOpen] = useState<number | null>(null);
    const lastTrigger = useRef<HTMLElement | null>(null);

    const openAt = (i: number) => {
        lastTrigger.current = document.activeElement as HTMLElement;
        setOpen(i);
    };
    const close = useCallback(() => {
        setOpen(null);
        lastTrigger.current?.focus();
    }, []);

    return (
        <>
            {banner && (
                <div className="relative">
                    <div
                        aria-hidden="true"
                        className="absolute -inset-x-2 -bottom-3 top-6 -z-10 rounded-[28px] border-3 border-nb-ink bg-nb-primary sm:-inset-x-4 sm:-bottom-4"
                    />
                    <BrowserFrame
                        src={banner}
                        alt={`${name} homepage`}
                        url={url}
                        priority
                        sizes="(min-width: 1280px) 1200px, 100vw"
                        onOpen={() => openAt(0)}
                    />
                </div>
            )}

            <div className={banner ? "mt-12" : ""}>{children}</div>

            {screens.length > 0 && (
                <section className="mt-14 sm:mt-20" aria-labelledby="screens-heading">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="nb-badge bg-nb-lime text-nb-ink">Screens</p>
                            <h2 id="screens-heading" className="nb-display mt-3 text-3xl md:text-5xl">
                                Inside the <span className="nb-hl-purple">build</span>
                            </h2>
                        </div>
                        <p className="text-sm font-semibold text-nb-ink/70">
                            {screens.length} {screens.length === 1 ? "screen" : "screens"} · click to enlarge
                        </p>
                    </div>

                    <ul className="mt-8 grid items-start gap-6 md:grid-cols-2 md:gap-8">
                        {screens.map((src, i) => {
                            // Every third tile spans the full row for rhythm.
                            const wide = i % 3 === 0;
                            return (
                                <li
                                    key={src}
                                    className={`rounded-[28px] border-3 border-nb-ink p-3 sm:p-5 ${MATS[i % MATS.length]} ${
                                        wide ? "md:col-span-2 md:p-8" : ""
                                    }`}
                                >
                                    <div className="mb-3 flex items-center gap-2 sm:mb-4">
                                        <span className="font-display text-sm font-bold text-nb-ink">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <span className="h-[3px] flex-1 rounded-full bg-nb-ink/15" aria-hidden="true" />
                                    </div>
                                    <BrowserFrame
                                        src={src}
                                        alt={`${name} screen ${i + 1}`}
                                        url={url}
                                        sizes={wide ? "(min-width: 1280px) 1150px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                                                        onOpen={() => openAt(i + offset)}
                                    />
                                </li>
                            );
                        })}
                    </ul>
                </section>
            )}

            {open !== null && (
                <Lightbox images={images} index={open} name={name} onClose={close} onIndex={setOpen} />
            )}
        </>
    );
}
