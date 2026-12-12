"use client";

import React, { useEffect, useState } from "react";
import parse, { domToReact } from "html-react-parser";
import Image from "next/image";
import { ArrowRightIcon, TimerIcon } from "@/app/_components/ui/icons";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { ScrollProgress } from "@/app/_components/ui/scroll-bar";
import { Doodle } from "@/app/_components/neo/Doodles";

interface Article {
    title: string;
    is_publish: boolean;
    content: string;
    tags: string[];
    banner_image: string;
    description: string;
    slug: string;
    created_at: string;
}

function ArticleDetail({ slug }: { slug: string }) {
    const [article, setArticle] = useState<Article | null>(null);
    const [headers, setHeaders] = useState<{ id: string; text: string }[]>([]);
    const [parsedContent, setParsedContent] = useState<React.ReactNode>(null);
    // New state for active header
    const [activeHeader, setActiveHeader] = useState<string>("");

    useEffect(() => {
        if (slug) {
            const fetchData = async () => {
                try {
                    const supabase = createClient();
                    const { data, error } = await supabase
                        .from("articles")
                        .select("*")
                        .eq("slug", slug)
                        .limit(1);
                    if (error) throw error;
                    if (data && data.length > 0) {
                        const fetchedArticle = data[0] as any;
                        setArticle(fetchedArticle);

                        const parsed = extractHeaders(fetchedArticle.content);
                        setParsedContent(parsed);
                    } else {
                        console.warn("No articles found with the provided slug.");
                    }
                } catch (error) {
                    console.error("Error fetching article:", error);
                }
            };

            fetchData();
        }
    }, [slug]);

    const extractHeaders = (htmlContent: string): React.ReactNode => {
        const headerList: { id: string; text: string }[] = [];

        const options = {
            replace: (domNode: any) => {
                if (domNode.name === "p") {
                    return (
                        <p className="mb-5 leading-relaxed text-nb-ink">
                            {domToReact(domNode.children)}
                        </p>
                    );
                }

                if (domNode.name === "li") {
                    return (
                        <li className="ml-5 list-disc text-nb-ink marker:text-nb-primary">
                            {domToReact(domNode.children)}
                        </li>
                    );
                }

                if (domNode.name === "h2") {
                    const textContent = domNode.children
                        .map((child: any) => {
                            if (child.type === "text") return child.data;
                            return child.children?.[0]?.data || "";
                        })
                        .join("")
                        .trim();

                    if (!textContent) {
                        return null;
                    }

                    const id = textContent
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/(^-|-$)+/g, "");

                    headerList.push({ id, text: textContent });

                    return React.createElement(
                        "h2",
                        {
                            id,
                            className:
                                "mt-10 mb-5 scroll-mt-28 rounded-xl border-3 border-nb-ink bg-nb-mint py-2.5 pl-5 pr-3 font-display text-2xl font-bold uppercase leading-tight text-nb-ink shadow-nb-sm sm:text-3xl",
                        },
                        textContent
                    );
                }
            },
        };

        const parsedData = parse(htmlContent, options);

        setHeaders(headerList.filter((header) => header.text.trim() !== ""));

        return parsedData;
    };

    // Set up Intersection Observer to track active header
    useEffect(() => {
        const observerOptions = {
            root: null, // relative to the viewport
            rootMargin: "0px 0px -80% 0px", // adjust this to trigger earlier/later
            threshold: 0,
        };

        const callback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveHeader(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(callback, observerOptions);

        // Select all h2 elements within the content area
        const headerElements = document.querySelectorAll(".content-detail h2");
        headerElements.forEach((element) => observer.observe(element));

        return () => {
            headerElements.forEach((element) => observer.unobserve(element));
        };
    }, [parsedContent]);

    const formatDate = (date: string) => {
        return new Intl.DateTimeFormat("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        }).format(new Date(date));
    };
    const downloadURL = article?.banner_image;

    if (!article) {
        return (
            <div className="container mx-auto p-4 flex flex-col lg:flex-row">
                <div className="w-full lg:pr-8">
                    <div
                        role="status"
                        className="nb-card flex h-[500px] w-full animate-pulse items-center justify-center bg-nb-lavender"
                    >
                        <svg
                            className="h-10 w-10 text-nb-ink/40"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 16 20"
                        >
                            <path d="M5 5V.13a2.96 2.96 0 0 0-1.293.749L.879 3.707A2.98 2.98 0 0 0 .13 5H5Z" />
                            <path d="M14.066 0H7v5a2 2 0 0 1-2 2H0v11a1.97 1.97 0 0 0 1.934 2h12.132A1.97 1.97 0 0 0 16 18V2a1.97 1.97 0 0 0-1.934-2ZM9 13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2Zm4 .382a1 1 0 0 1-1.447.894L10 13v-2l1.553-1.276a1 1 0 0 1 1.447.894v2.764Z" />
                        </svg>
                        <span className="sr-only">Loading...</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full sm:container mx-auto p-4 flex flex-col lg:flex-row scroll-smooth">
            <ScrollProgress className="top-[0px] h-1.5 bg-none bg-nb-primary" />

            <div className="relative w-full lg:pr-8">
                <Doodle kind="sparkle" className="-top-3 right-2 z-10 w-10 sm:w-14 lg:right-10" color="text-nb-lime" rotate={-10} />
                {downloadURL && (
                    <Image
                        src={downloadURL}
                        alt={article.title}
                        width={1000}
                        height={1000}
                        className="mb-8 h-auto w-full rounded-[20px] border-3 border-nb-ink object-cover shadow-nb md:h-[500px]"
                    />
                )}

                <h1 className="nb-display mb-8 text-3xl sm:text-4xl md:text-6xl">
                    {article.title}
                </h1>
                <div className="my-6 flex flex-wrap items-center justify-between gap-4 border-b-3 border-dashed border-nb-ink pb-6">
                    <div className="flex flex-wrap items-center gap-2">
                        {article.tags.map((tag: string) => (
                            <span
                                key={tag}
                                className="nb-badge capitalize"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                    <div className="flex sm:items-center gap-4 flex-col sm:flex-row">
                        <p className="nb-chip bg-nb-peach">
                            Published on {article.created_at && formatDate(article.created_at)}
                        </p>
                    </div>
                </div>

                <div className="flex">
                    <div className="w-full lg:w-3/4 lg:pr-9">
                        <div className="prose-lg content-detail text-nb-ink">
                            {parsedContent}
                        </div>
                    </div>
                    <div className="hidden lg:inline lg:w-1/4 mt-8 lg:mt-0">
                        <div className="nb-card sticky top-28 bg-nb-lavender p-5">
                            <h2 className="mb-4 font-display text-xl font-bold uppercase tracking-wide text-nb-ink">
                                Table of Contents
                            </h2>
                            <ul className="space-y-2">
                                {headers.map((header) => (
                                    <li key={header.id}>
                                        <Link
                                            href={`#${header.id}`}
                                            className={`
                        flex items-center rounded-lg px-2 py-1 text-sm transition-all duration-300 hover:underline
                        ${activeHeader === header.id ? "border-2 border-nb-ink bg-nb-primary font-bold text-white shadow-nb-xs" : "font-medium text-nb-ink"}
                      `}
                                        >
                                            {header.text}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ArticleDetail;
