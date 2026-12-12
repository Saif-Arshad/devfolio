"use client"

import React, { useEffect, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, Edit3, PinIcon, TrashIcon } from '@/app/_components/ui/icons';
import Link from 'next/link';
import Image from 'next/image';
import ProjectDrawer from './ProjectDrawer';
import { createClient } from '@/utils/supabase/client';
import { Input } from '@/app/_components/ui/input';
import { STACKS } from '@/app/_lib/stack';
import { Sticker, Hl } from '@/app/_components/neo/SectionHeading';

const PASTELS = ['bg-nb-mint', 'bg-nb-lime', 'bg-nb-peach', 'bg-nb-pink', 'bg-nb-lavender'];

// Clear the cached project pages so changes show up right away.
const refreshProjectCache = () =>
    fetch("/api/revalidate-projects", { method: "POST" }).catch(() => {});

function Projects() {
    const [allProjects, setAllProjects] = useState<any>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [isClient, setIsClient] = useState(false);
    const [totalPages, setTotalPages] = useState(0);
    const limit = 6;
    useEffect(() => {
        setIsClient(true);
    }, []);

    const fetchProjects = async (page: number, query: string) => {
        try {
            const supabase = createClient();
            const from = (page - 1) * limit;
            const to = from + limit - 1;
            let request = supabase
                .from("projects")
                .select("*", { count: "exact" })
                .order("created_at", { ascending: false })
                .range(from, to);
            if (query.trim()) {
                request = request.ilike("name", `%${query}%`);
            }
            const { data, count, error } = await request;
            if (error) throw error;
            setAllProjects(data);
            setTotalPages(Math.ceil((count || 0) / limit));
        } catch (error) {
            console.error("Error fetching articles:", error);
        }
    };

    useEffect(() => {
        fetchProjects(currentPage, searchQuery);
    }, [currentPage, searchQuery]);

    const handlePublish = (id: string, isPublish: boolean) => {
        const supabase = createClient();
        supabase
            .from("projects")
            .update({ is_publish: !isPublish })
            .eq("id", id)
            .then(({ error }) => {
                if (error) {
                    console.error("Error updating article:", error);
                } else {
                    refreshProjectCache();
                    fetchProjects(currentPage, searchQuery);
                }
            });
    }

    const handlePagination = (direction: "next" | "prev") => {
        if (direction === "next" && currentPage < totalPages) {
            setCurrentPage((prev) => prev + 1);
        } else if (direction === "prev" && currentPage > 1) {
            setCurrentPage((prev) => prev - 1);
        }
    };
    const deleteHandler = async (id: any) => {

        const isConfirm = confirm("Are you sure you want to delete this article?");
        if (isConfirm) {

            try {
                const supabase = createClient();
                const { error } = await supabase.from("projects").delete().eq("id", id);
                if (error) throw error;
                await refreshProjectCache();
                fetchProjects(currentPage, searchQuery);
            } catch (error) {
                console.error("Error deleting article:", error);
            }


        }

    }
    if (!isClient) return null;
    return (
        <div className='px-5 py-10 text-nb-ink lg:px-10'>
            <div className='flex flex-col items-start justify-between gap-6 md:flex-row md:items-end'>
                <div>
                    <Sticker tilt={2}>Dashboard</Sticker>
                    <h2 className='nb-display mt-4 text-4xl sm:text-5xl'>
                        All <Hl tone="purple">Projects</Hl> ({allProjects?.length || 0})
                    </h2>
                </div>
                <div className='flex w-full flex-wrap items-center gap-4 md:w-auto'>
                    <div className='relative flex flex-1 items-center sm:flex-none'>
                        <Input
                            type='text'
                            className='nb-input h-12 w-full min-w-0 sm:w-[220px]'
                            placeholder='Search Projects...'
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <ProjectDrawer
                        button={
                            <button className='nb-btn nb-btn-primary py-2.5'>
                                Add Project
                            </button>
                        }
                    />
                </div>
            </div>

            <div className='mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4'>
                {allProjects?.map((article: any, i: number) => {
                    const downloadURL = article?.banner;

                    return(
                    <div key={article.slug} className={`nb-card nb-lift mb-3 p-4 ${PASTELS[i % PASTELS.length]}`}>
                        <div className='mb-4 flex items-center justify-between gap-2 border-b-3 border-nb-ink pb-3'>
                            <div className='flex flex-wrap items-center gap-2'>
                                <span
                                    onClick={() => { handlePublish(article.id, article.is_publish) }}
                                    className={`${article.is_publish ? "bg-nb-primary text-white" : "bg-nb-pop text-nb-ink"} flex cursor-pointer items-center justify-center rounded-full border-2.5 border-nb-ink px-3 py-1 text-sm font-bold capitalize shadow-nb-xs transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none`}>
                                    {article.is_publish ? "Published" : "Draft"}
                                </span>
                                {
                                    article.is_featured &&
                                    <span
                                        className={`flex cursor-pointer items-center justify-center gap-x-1 rounded-full border-2.5 border-nb-ink bg-nb-lime px-3 py-1 text-sm font-bold capitalize text-nb-ink shadow-nb-xs`}>
                                        <PinIcon className='h-4 w-4' />
                                        Featured
                                    </span>

                                }

                            </div>
                            <div className='flex items-center gap-x-2'>
                                <ProjectDrawer
                                    button={
                                        <button
                                            aria-label="Edit project"
                                            className='nb-icon-btn h-9 w-9 hover:bg-nb-lime'
                                        >
                                            <Edit3 className='h-4 w-4 cursor-pointer' />
                                        </button>
                                    }
                                    project={article}
                                />

                                <button onClick={() => deleteHandler(article.id)} aria-label="Delete project" className='nb-icon-btn h-9 w-9 bg-nb-pop'>
                                    <TrashIcon className='h-4 w-4 cursor-pointer' />
                                </button>
                            </div>
                        </div>
                        <div className='relative h-[200px] overflow-hidden rounded-xl border-3 border-nb-ink bg-nb-paper'>

                            <Image
                                alt={article.name}
                                    src={downloadURL}
                                layout='fill'
                            // className=' w-full object-cover rounded-xl'
                            />
                        </div>
                        <div className='my-2 mt-5 flex flex-wrap items-center gap-2'>
                            {
                                article.tech.map((tag: string) => (
                                    <span key={tag} className='flex h-9 w-9 items-center justify-center rounded-lg border-2.5 border-nb-ink bg-nb-paper shadow-nb-xs [&_svg]:h-5 [&_svg]:w-5'>{STACKS[tag]}</span>
                                ))
                            }
                        </div>
                        <h3 className='mt-5 font-display text-2xl font-bold uppercase leading-tight tracking-tight'>{article.name}</h3>
                        <div className='my-3 flex flex-wrap items-center gap-2'>
                            {
                                article.tags.map((tag: string, index: number) => (

                                    <span key={index} className='nb-badge capitalize'>

                                        {tag}
                                    </span>

                                ))
                            }
                        </div>
                        <p className='mt-4 text-sm text-nb-ink/80'>{article.description}</p>
                        <div className='mt-4 flex items-center justify-end'>
                            <Link href={`/work/${article.slug}`}>
                                <button className='nb-btn nb-btn-light py-2'>
                                    Preview
                                </button>
                            </Link>
                        </div>
                    </div>
                )})}
            </div>

            <div className='flex items-center mt-10 justify-center gap-4'>
                <button
                    onClick={() => handlePagination("prev")}
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                    className={`nb-icon-btn ${currentPage === 1 ? "cursor-not-allowed opacity-40" : "bg-nb-primary text-white"}`}
                >
                    <ChevronLeftIcon className='h-5 w-5' />
                </button>
                <span className='font-display text-base font-bold uppercase tracking-wide'>Page {currentPage} of {totalPages}</span>
                <button
                    onClick={() => handlePagination("next")}
                    disabled={currentPage === totalPages}
                    aria-label="Next page"
                    className={`nb-icon-btn ${currentPage === totalPages ? "cursor-not-allowed opacity-40" : "bg-nb-primary text-white"}`}
                >
                    <ChevronRightIcon className='h-5 w-5' />
                </button>
            </div>
        </div>
    );
}

export default Projects;
