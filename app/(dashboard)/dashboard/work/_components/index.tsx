"use client"

import React, { useEffect, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, Edit3, PinIcon, TrashIcon } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import ProjectDrawer from './ProjectDrawer';
import { createClient } from '@/utils/supabase/client';
import { Input } from '@/app/_components/ui/input';
import { STACKS } from '@/app/_lib/stack';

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
        <div className='py-10 px-5 lg:px-10 '>
            <div className='flex items-center justify-between'>
                <h2 className='text-2xl font-bold'>
                    All Projects ({allProjects?.length || 0})
                </h2>
                <div className='flex items-center gap-x-5'>
                    <div className='flex items-center relative'>
                        <Input
                            type='text'
                            className='w-[200px] lg:w-[220px]'
                            placeholder='Search Projects...'
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <ProjectDrawer
                        button={
                            <button className='bg-primaryColor text-black hover:scale-105 duration-200 py-2 px-4 rounded-full'>
                                Add Project
                            </button>
                        }
                    />
                </div>
            </div>

            <div className='mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5'>
                {allProjects?.map((article: any) => {
                    const downloadURL = article?.banner;

                    return(
                    <div key={article.slug} className='p-4 border rounded-2xl mb-3 bg-neutral-800'>
                        <div className='flex items-center justify-between pb-3 mb-3 border-b border-neutral-700'>
                            <div className='flex items-center gap-x-2'>
                                <span
                                    onClick={() => { handlePublish(article.id, article.is_publish) }}
                                    className={`${article.is_publish ? "bg-primaryColor text-gray-800" : "bg-red-500 text-white"} cursor-pointer  px-3 py-1 rounded-full capitalize flex items-center justify-center text-sm`}>
                                    {article.is_publish ? "Published" : "Draft"}
                                </span>
                                {
                                    article.is_featured &&
                                    <span
                                        className={` bg-primaryColor gap-x-1 text-gray-800 cursor-pointer  px-3 py-1 rounded-full capitalize flex items-center justify-center text-sm`}>
                                        <PinIcon className='h-4 w-4 text-gray-800' />
                                        Featured
                                    </span>

                                }

                            </div>
                            <div className='flex items-center gap-x-2'>
                                <ProjectDrawer
                                    button={
                                        <button

                                        >
                                            <Edit3 className='h-5 w-5 cursor-pointer text-green-500' />
                                        </button>
                                    }
                                    project={article}
                                />

                                <button onClick={() => deleteHandler(article.id)}>
                                    <TrashIcon className='h-5 w-5 cursor-pointer text-red-500' />
                                </button>
                            </div>
                        </div>
                        <div className='relative h-[200px] rounded-xl overflow-hidden'>

                            <Image
                                alt={article.name}
                                    src={downloadURL}
                                layout='fill'
                            // className=' w-full object-cover rounded-xl'
                            />
                        </div>
                        <div className='flex items-center gap-2 my-2 mt-5'>
                            {
                                article.tech.map((tag: string) => (
                                    <span key={tag}>{STACKS[tag]}</span>
                                ))
                            }
                        </div>
                        <h3 className='font-bold capitalize mt-5 text-xl'>{article.name}</h3>
                        <div className='flex items-center gap-2 my-2'>
                            {
                                article.tags.map((tag: string, index: number) => (

                                    <span key={index} className='bg-neutral-700 text-gray-400 px-3 py-1 rounded-full capitalize flex items-center justify-center text-sm'>

                                        {tag}
                                    </span>

                                ))
                            }
                        </div>
                        <p className='text-sm text-gray-300 mt-5'>{article.description}</p>
                        <div className='flex items-center justify-end'>
                            <Link href={`/work/${article.slug}`}>
                                <button className='bg-primaryColor text-black hover:scale-105 duration-200 py-2 px-4 rounded-full'>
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
                    className={`p-2  rounded-md ${currentPage === 1 ? "bg-transparent border cursor-not-allowed" : "bg-primaryColor text-black"}`}
                >
                    <ChevronLeftIcon className='h-5 w-5' />
                </button>
                <span className='text-sm'>Page {currentPage} of {totalPages}</span>
                <button
                    onClick={() => handlePagination("next")}
                    disabled={currentPage === totalPages}
                    className={`p-2 rounded-md ${currentPage === totalPages ? "bg-transparent border cursor-not-allowed" : "bg-primaryColor text-black"}`}
                >
                    <ChevronRightIcon className='h-5 w-5' />
                </button>
            </div>
        </div>
    );
}

export default Projects;
