"use client";

import React, { useEffect, useState, useCallback } from "react";
import { ArrowUpRight, Search } from "@/app/_components/ui/icons";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { Input } from "@/app/_components/ui/input";
import { Doodle } from "@/app/_components/neo/Doodles";
import { Reveal } from "@/app/_components/neo/Reveal";
import { Hl, Sticker } from "@/app/_components/neo/SectionHeading";
import { ArticleCard, ArticleCardSkeleton, ARTICLE_CARD_BGS } from "@/app/_components/neo/ArticleCard";


function ArticlesMain() {
    const [randomBlog, setRandomBlog] = useState<any>(null);
    const [allArticles, setAllArticles] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const limit = 6;

    const fetchArticles = useCallback(
        async (page: number, query: string, isLoadMore = false) => {
            setLoading(true);
            try {
                const supabase = createClient();
                const from = (page - 1) * limit;
                const to = from + limit - 1;
                let request = supabase
                    .from("articles")
                    .select("*", { count: "exact" })
                    .eq("is_publish", true)
                    .order("created_at", { ascending: false })
                    .range(from, to);

                if (query.trim()) {
                    request = request.ilike("title", `%${query}%`);
                }

                const { data, count, error } = await request;
                if (error) throw error;

                setTotalPages(Math.ceil((count || 0) / limit));

                if (isLoadMore) {
                    setAllArticles((prev) => [...prev, ...(data || [])]);
                } else {
                    setAllArticles(data || []);
                }

                if (!randomBlog && data && data.length > 0) {
                    const randomIndex = Math.floor(
                        Math.random() * data.length
                    );
                    setRandomBlog(data[randomIndex]);
                }
            } catch (error) {
                console.error("Error fetching articles:", error);
            } finally {
                setLoading(false);
            }
        },
        [randomBlog]
    );

    useEffect(() => {
        setAllArticles([]);
        setCurrentPage(1);
    }, [searchQuery]);

    useEffect(() => {
        fetchArticles(currentPage, searchQuery, currentPage > 1);
    }, [currentPage, searchQuery, fetchArticles]);


    useEffect(() => {
        const handleScroll = () => {
            const bottomOffset = 300;
            const reachedBottom =
                window.innerHeight + window.scrollY >=
                document.body.offsetHeight - bottomOffset;

            if (!loading && reachedBottom && currentPage < totalPages) {
                setCurrentPage((prev) => prev + 1);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [loading, currentPage, totalPages]);

    const formatDate = (date: string) => {
        return new Intl.DateTimeFormat("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        }).format(new Date(date));
    };
    const downloadURL = randomBlog?.banner_image;
    return (
        <div className="flex flex-wrap h-full w-full z-20">
            <div className="w-full min-h-[75vh] lg:py-10 py-5 lg:px-10 px-4 flex flex-col">
                {loading && allArticles.length === 0 ? (
                    <div
                        role="status"
                        className="nb-card flex h-[350px] w-full animate-pulse items-center justify-center bg-nb-lavender sm:h-[500px]"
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
                ) : randomBlog ? (
                    <div className="relative">
                        <Doodle kind="sparkle" className="-top-4 right-4 z-20 w-12 sm:w-16" color="text-nb-lime" rotate={-12} />
                        <Doodle kind="star" className="-bottom-6 right-[10%] z-20 hidden w-12 lg:block" color="text-nb-primary" rotate={10} delay={1.4} />
                        <div className="nb-card relative overflow-hidden bg-nb-paper">
                                <img
                                    src={downloadURL}
                                height={1000}
                                width={1000}
                                alt="Blog Image"
                                className="w-full h-[350px] sm:h-[500px] object-cover"
                            />
                        </div>
                        <Link
                            href={`/articles/${randomBlog.slug}`}
                            className="nb-card nb-lift group absolute -bottom-10 z-10 mx-3 block bg-nb-peach p-4 text-nb-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-nb-primary focus-visible:ring-offset-4 focus-visible:ring-offset-nb-bg sm:mx-8 lg:left-10 lg:w-[520px] lg:p-7"
                        >
                            {randomBlog.tags?.[0] && (
                                <span className="nb-badge absolute -top-4 left-4 -rotate-3 capitalize shadow-nb-sm">
                                    {randomBlog.tags[0]}
                                </span>
                            )}
                            <h2 className="mt-2 line-clamp-3 font-display text-xl font-bold uppercase leading-[1.05] text-nb-ink md:text-3xl">
                                {randomBlog.title}
                            </h2>
                            <span aria-hidden className="mt-2 block h-1.5 w-14 rounded-full border-2 border-nb-ink bg-nb-primary transition-[width] duration-300 group-hover:w-full motion-reduce:transition-none" />
                            <div className="mt-4 flex items-center justify-between gap-3">
                                <div className="flex min-w-0 items-center">
                                    <img
                                        src="/images/icon.jpg"
                                        alt="Author Avatar"
                                        height={100}
                                        width={100}
                                        className="h-10 w-10 shrink-0 rounded-full border-3 border-nb-ink object-cover"
                                    />
                                    <div className="ml-2 min-w-0">
                                        <p className="truncate font-bold text-nb-ink">
                                            Saif Ur Rehman
                                        </p>
                                        <p className="truncate text-xs font-medium text-nb-ink/80">
                                            {randomBlog.created_at && formatDate(randomBlog.created_at)}
                                        </p>
                                    </div>
                                </div>
                                <span aria-hidden className="nb-icon-btn transition-transform duration-300 group-hover:rotate-45 group-hover:bg-nb-primary group-hover:text-white motion-reduce:transition-none">
                                    <ArrowUpRight className="h-5 w-5" />
                                </span>
                            </div>
                        </Link>
                    </div>
                ) : null}
                <div className="flex gap-10 sm:items-center justify-between w-full my-12 sm:my-20 mt-16 sm:mt-28 flex-col-reverse sm:flex-row">
                    <Reveal>
                    <Sticker tilt={2}>Articles</Sticker>
                    <h2 className="nb-display mt-4 flex items-center text-[2.1rem] sm:text-6xl">
                        Latest <Hl tone="purple">&nbsp;Articles</Hl>
                        {/* <span className="bg-neutral-800 text-lg p-1 rounded-full font-light px-3.5 mx-2 flex items-center justify-center">
                            {allArticles?.length || 0}
                        </span> */}
                    </h2>
                    </Reveal>
                    <div className="flex items-center relative">
                        <Search aria-hidden="true" className="pointer-events-none absolute left-4 z-10 h-5 w-5 text-nb-ink" />
                        <Input
                            type="text"
                            className="nb-input h-12 w-full rounded-full bg-nb-paper pl-12 text-base text-nb-ink placeholder:text-nb-ink/60 focus:border-solid focus:shadow-[4px_4px_0_var(--nb-ink),0_0_0_4px_var(--nb-primary)] sm:w-[240px] md:text-base lg:w-[300px]"
                            aria-label="Search articles"
                            placeholder="Search articles..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                <div className="grid w-full grid-cols-1 gap-8 pb-2 pr-2 md:grid-cols-2 2xl:grid-cols-3">
                    {allArticles.map((article: any, i: number) => (
                        <Reveal key={article.id} index={i % 6} className="h-full">
                            <ArticleCard
                                href={`/articles/${article.slug}`}
                                title={article.title}
                                image={article?.banner_image}
                                tags={article.tags}
                                date={article.created_at}
                                excerpt={article.description}
                                bg={ARTICLE_CARD_BGS[i % ARTICLE_CARD_BGS.length]}
                                size="lg"
                            />
                        </Reveal>
                    ))}
                    {loading && allArticles.length === 0 &&
                        [0, 1, 2, 3].map((i) => (
                            <ArticleCardSkeleton key={i} bg={ARTICLE_CARD_BGS[i % ARTICLE_CARD_BGS.length]} />
                        ))}
                </div>

                {loading && allArticles.length > 0 && (
                    <div className="mt-8 text-center"><span className="nb-chip">Loading more...</span></div>
                )}
            </div>
        </div>
    );
}

export default ArticlesMain;
