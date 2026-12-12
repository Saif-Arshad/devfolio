"use client";

import React, { useEffect, useState } from "react";
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "../../../../_components/ui/drawer";
import "react-quill/dist/quill.snow.css";
import { Input } from "../../../../_components/ui/input";
import InputTags from "./InputTags";
import { createClient } from "@/utils/supabase/client";
import { uploadImage } from "../../../../_lib/upload-file";
import dynamic from "next/dynamic";
const RichTextEditor = dynamic(() => import('./editor'), {
    ssr: false,
});
import { useRouter } from "next/navigation";

function ArticleDrawer({ button, article }: { button: any; article?: any }) {
    const [content, setContent] = useState("");
    const [isClient, setIsClient] = useState(false);
    const [tags, setTags] = useState<string[]>([]);
    const [title, setTitle] = useState("");
    const [slug, setSlug] = useState("");
    const [description, setDescription] = useState("");
    const [bannerImage, setBannerImage] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [isEdit, setIsEdit] = useState(false);
    const router = useRouter()
    useEffect(() => {
        if (article) {
            setContent(article.content)
            setTitle(article.title)
            setSlug(article.slug)
            setDescription(article.description)
            setTags(article.tags)
            setIsEdit(true)
        }
    }, [article])
    useEffect(() => {
        if (!isEdit && title) {
            const generatedSlug = title.split(" ").join("-").toLowerCase();
            setSlug(generatedSlug);
        }
    }, [title, isEdit]);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const handleSubmit = async () => {
        const supabase = createClient();
        if (isEdit) {
            if (!title || !content || !tags.length || !description) {
                setErrorMessage("Please fill in all the fields.");
                return;
            }
            setLoading(true);
            setErrorMessage("");
            setSuccessMessage("");

            try {
                const bannerImageUrl = bannerImage ? await uploadImage(bannerImage) : article.banner_image;
                const { error } = await supabase.from("articles").update({
                    title,
                    tags,
                    content,
                    slug,
                    description,
                    banner_image: bannerImageUrl,
                }).eq("id", article.id);
                if (error) throw error;

                setSuccessMessage("Article Updated successfully!");
                setBannerImage(null);
                setContent("")
                setTitle("")
                setSlug("")
                setDescription("")
                setTags([])
                router.refresh()
            } catch (error) {
                setErrorMessage("Failed to publish the article. Please try again.");
            } finally {
                setLoading(false);
            }
        }
        else {


            if (!title || !content || !bannerImage || !tags.length || !description) {
                setErrorMessage("Please fill in all the fields.");
                return;
            }
            setLoading(true);
            setErrorMessage("");
            setSuccessMessage("");

            try {
                const bannerImageUrl = bannerImage ? await uploadImage(bannerImage) : null;
                const { error } = await supabase.from("articles").insert({
                    title,
                    tags,
                    content,
                    slug,
                    description,
                    banner_image: bannerImageUrl,
                });
                if (error) throw error;

                setSuccessMessage("Article published successfully!");
                setBannerImage(null);
                setContent("")
                setTitle("")
                setSlug("")
                setDescription("")
                setTags([])
                router.refresh()


            } catch (error) {
                setErrorMessage("Failed to publish the article. Please try again.");
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <Drawer>
            <DrawerTrigger asChild>{button}</DrawerTrigger>
            <DrawerContent className="nb-theme h-full min-w-[300px] max-w-[100vw] md:min-w-[800px]">
                <DrawerHeader className="border-b-3 border-nb-ink bg-nb-lavender px-5 py-4">
                    <DrawerTitle className="flex flex-wrap items-center justify-between gap-3">
                        <span className="nb-display text-3xl">
                            Add a new Article
                        </span>

                        {errorMessage && (
                            <div role="alert" className="mt-2 rounded-xl border-2.5 border-nb-ink bg-nb-pink px-3 py-1.5 text-center font-body text-sm font-semibold normal-case text-nb-ink shadow-nb-xs">
                                {errorMessage}
                            </div>
                        )}
                        {successMessage && (
                            <div role="status" className="mt-2 rounded-xl border-2.5 border-nb-ink bg-nb-lime px-3 py-1.5 text-center font-body text-sm font-semibold normal-case text-nb-ink shadow-nb-xs">
                                {successMessage}
                            </div>
                        )}
                    </DrawerTitle>
                </DrawerHeader>
                <div className="flex h-full flex-col items-center gap-4 overflow-y-auto px-5 py-7 text-nb-ink">
                    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
                        <Input
                            type="text"
                            placeholder="Title"
                            className="nb-input h-12 w-full"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                        <Input
                            type="file"
                            className="nb-input h-12 w-full cursor-pointer border-dashed bg-nb-mint py-2 file:mr-3 file:rounded-full file:border-2 file:border-solid file:border-nb-ink file:bg-nb-paper file:px-3 file:font-bold file:text-nb-ink"
                            placeholder="Banner Image"
                            onChange={(e) => setBannerImage(e.target.files?.[0] || null)}
                        />
                    </div>
                    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">

                        <Input
                            type="text"
                            className="nb-input h-12 w-full"
                            placeholder="Slug"
                            value={slug}
                            onChange={(e) => setSlug(e.target.value)}
                        />
                        <Input
                            type="text"
                            className="nb-input h-12 w-full"
                            value={description}
                            placeholder="Description"
                            onChange={(e) => setDescription(e.target.value)}
                        />

                    </div>
                    <InputTags value={tags} onChange={(updatedTags) => setTags(updatedTags)} />

                    {isClient && (
                        <RichTextEditor
                            value={content}
                            setValue={setContent}
                        />
                    )}
                    <div className="mt-14 flex w-full flex-col gap-2 border-t-3 border-nb-ink pt-5">
                        <div className="flex justify-end gap-3">
                            <DrawerClose>
                                <button className="nb-btn nb-btn-light py-2">Cancel</button>
                            </DrawerClose>
                            <button
                                onClick={handleSubmit}
                                className="nb-btn nb-btn-primary py-2 disabled:opacity-60"
                                disabled={loading}
                            >
                                {
                                    isEdit ?
                                        loading ? "Updating..." : "Update"
                                        : loading ? "Publishing..." : "Publish"
                                }
                            </button>
                        </div>

                    </div>
                </div>
            </DrawerContent>
        </Drawer>
    );
}

export default ArticleDrawer;
