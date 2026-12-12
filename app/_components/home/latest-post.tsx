"use client";

import { createClient } from '@/utils/supabase/client';
import { CircleArrowOutUpRightIcon } from '@/app/_components/ui/icons';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { Doodle } from '../neo/Doodles';
import { Hl, Sticker } from '../neo/SectionHeading';
import { Reveal } from '../neo/Reveal';
import { ArticleCard, ArticleCardSkeleton, ARTICLE_CARD_BGS } from '../neo/ArticleCard';


function LatestPost() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [allArticles, setAllArticles] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchArticles = async () => {
        setLoading(true);
        try {
            const supabase = createClient();
            const { data, error } = await supabase
                .from("articles")
                .select("title,banner_image,created_at,slug,tags")
                .eq("is_publish", true)
                .order("created_at", { ascending: false })
                .limit(3);
            if (error) throw error;
            setAllArticles(data || []);

        } catch (error) {
            console.error("Error fetching articles:", error);
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        fetchArticles();
    }, []);
    return (
        <section className='relative flex items-center flex-col w-full overflow-hidden py-12 sm:py-20 px-4 lg:px-10 xl:px-20'>
            <Doodle kind="sparkle" className="right-[3%] top-6 hidden w-10 md:block" color="text-nb-pop" rotate={-12} />

            <Reveal className='relative z-10 flex flex-col-reverse sm:flex-row justify-between sm:items-end gap-4 w-full border-b-3 border-dashed border-nb-ink pb-6'>
                <div>
                <Sticker tilt={-3}>Blog</Sticker>
                <h3 className="nb-display mt-5 text-3xl sm:text-6xl">
                    Recent <Hl tone="purple">posts.</Hl>
                    <span className="mt-3 block font-body text-base font-medium normal-case tracking-normal text-nb-ink/80">
                        Stories and perspectives worth exploring.
                    </span>
                </h3>
                </div>

                <Link href={`/articles`} className='hidden sm:block sm:self-auto'>
                    <button className='nb-btn nb-btn-primary group'>
                        <CircleArrowOutUpRightIcon className='h-4 w-4 sm:hidden' />

                        View All
                    </button>
                </Link>
            </Reveal>

            <div className='relative z-10 mt-10 sm:mt-14 grid w-full grid-cols-1 gap-8 pb-2 pr-2 md:grid-cols-2 xl:grid-cols-3'>
                {loading
                    ? [0, 1, 2].map((i) => (
                        <ArticleCardSkeleton key={i} bg={ARTICLE_CARD_BGS[i % ARTICLE_CARD_BGS.length]} />
                    ))
                    : allArticles.map((article, index) => (
                        <Reveal key={article.slug} index={index} className='h-full'>
                            <ArticleCard
                                href={`/articles/${article.slug}`}
                                title={article.title}
                                image={article?.banner_image}
                                tags={article.tags}
                                date={article.created_at}
                                bg={ARTICLE_CARD_BGS[index % ARTICLE_CARD_BGS.length]}
                            />
                        </Reveal>
                    ))}
            </div>
        </section>
    )
}

export default LatestPost