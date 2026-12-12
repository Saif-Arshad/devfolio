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
import { Input } from "../../../../_components/ui/input";
import { createClient } from "@/utils/supabase/client";
import { uploadImage } from "../../../../_lib/upload-file";
import { useRouter } from "next/navigation";
import InputTags from "../../articles/_components/InputTags";
import { Trash } from "@/app/_components/ui/icons";

// Clear the cached project pages so changes show up right away.
const refreshProjectCache = () =>
    fetch("/api/revalidate-projects", { method: "POST" }).catch(() => {});

const textareaClass =
    "nb-input min-h-[110px] py-3 text-base md:text-sm";
function ProjectDrawer({ button, project }: any) {
    const [role, setRole] = useState("");
    const [category, setCategory] = useState("");
    const [problem, setProblem] = useState("");
    const [approach, setApproach] = useState("");
    const [outcome, setOutcome] = useState("");
    const [features, setFeatures] = useState<string[]>([]);
    const [tags, setTags] = useState<string[]>([]);
    const [tech, setTech] = useState<string[]>([]);
    const [name, setName] = useState("");
    const [github_url, setGithubURL] = useState("");
    const [live_url, setLiveURL] = useState("");
    const [slug, setSlug] = useState("");
    const [description, setDescription] = useState("");
    const [bannerImage, setBannerImage] = useState<File | null>(null);
    const [uploadedImages, setUploadedImages] = useState<File[]>([]);
    const [galleryState, setGallery] = useState<string[]>([]);
    const [isFeatured, setIsFeatured] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [isEdit, setIsEdit] = useState(false);
    const router = useRouter();

    useEffect(() => {
        if (project) {
            setRole(project.role || "");
            setCategory(project.category || "");
            setProblem(project.problem || "");
            setApproach(project.approach || "");
            setOutcome(project.outcome || "");
            setFeatures(project.features || []);
            setName(project.name);
            setSlug(project.slug);
            setDescription(project.description);
            setGallery(project.gallery);
            setTags(project.tags);
            setTech(project.tech);
            setLiveURL(project.live_url);
            setGithubURL(project.github_url);
            setIsEdit(true);
            setIsFeatured(project.is_featured);
        }
    }, [project]);

    useEffect(() => {
        if (name && !isEdit) {
            const slug = name.split(" ").join("-").toLowerCase();
            setSlug(slug);
        }
    }, [name, isEdit]);

    const handleImageUpload = (event: any) => {
        const files = Array.from(event.target.files);
        setUploadedImages((prevImages: any) => [...prevImages, ...files]);
    };

    const handleImageDelete = (index: any) => {
        setUploadedImages((prevImages) => prevImages.filter((_, i) => i !== index));
    };
    const handleImageDeleteGalary = (index: any) => {
        setGallery((prevImages) => prevImages.filter((_, i) => i !== index));
    };

    const handleSubmit = async () => {
        if (!name || !description || !role || !problem || !approach || !outcome || !tech.length) {
            setErrorMessage("Please fill in all the fields.");
            return;
        }
        setLoading(true);
        setErrorMessage("");
        setSuccessMessage("");

        try {
            const supabase = createClient();
            if (!bannerImage && !isEdit) {
                setErrorMessage("Please upload a banner image.");
                setLoading(false);
                return;
            }
            const bannerImageUrl = bannerImage ? await uploadImage(bannerImage)
                : project.banner;
            if (!bannerImageUrl) {
                setErrorMessage("Please upload a banner image.");
                setLoading(false);
                return;
            }
            await Promise.all(uploadedImages.map((file) => uploadImage(file).then((res) => { if (res) galleryState.push(res); })))
            const data = {
                name: name.trim(),
                tags,
                role,
                category: category || null,
                problem,
                approach,
                outcome,
                features,
                slug,
                tech,
                description,
                banner: bannerImageUrl,
                is_featured: isFeatured,
                gallery: galleryState,
                github_url: github_url || null,
                live_url: live_url || null,
            };


            if (isEdit) {

                const { error } = await supabase.from("projects").update(data).eq("id", project.id);
                if (error) throw error;
                setSuccessMessage("Project updated successfully!");
            } else {
                const { error } = await supabase.from("projects").insert(data);
                if (error) throw error;
                setSuccessMessage("Project created successfully!");
            }

            await refreshProjectCache();
            setBannerImage(null);
            setUploadedImages([]);
            setRole("");
            setCategory("");
            setProblem("");
            setApproach("");
            setOutcome("");
            setFeatures([]);
            setName("");
            setSlug("");
            setDescription("");
            setGithubURL("");
            setLiveURL("");
            setGallery([]);
            setTags([]);
            setTech([]);
            setIsFeatured(false);
            router.refresh();
        } catch (error) {
            setErrorMessage("Failed to save the project. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Drawer>
            <DrawerTrigger asChild>{button}</DrawerTrigger>
            <DrawerContent className="nb-theme h-full min-w-[300px] max-w-[100vw] md:min-w-[800px]">
                <DrawerHeader className="border-b-3 border-nb-ink bg-nb-peach px-5 py-4">
                    <DrawerTitle className="flex flex-wrap items-center justify-between gap-3">
                        <span className="nb-display flex items-center gap-x-3 text-3xl">
                            <label className="inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={isFeatured}
                                    onChange={(e) => setIsFeatured(e.target.checked)}
                                    className="sr-only peer"
                                />
                                <div className="peer relative h-7 w-12 rounded-full border-3 border-nb-ink bg-nb-paper shadow-nb-xs after:absolute after:start-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:border-2 after:border-nb-ink after:bg-nb-ink after:transition-all after:content-[''] peer-checked:bg-nb-primary peer-checked:after:translate-x-5 peer-checked:after:bg-nb-paper peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-nb-primary rtl:peer-checked:after:-translate-x-5"></div>
                            </label>
                            Project Management
                        </span>

                        {errorMessage && <div role="alert" className="mt-2 rounded-xl border-2.5 border-nb-ink bg-nb-pink px-3 py-1.5 font-body text-sm font-semibold normal-case text-nb-ink shadow-nb-xs">{errorMessage}</div>}
                        {successMessage && <div role="status" className="mt-2 rounded-xl border-2.5 border-nb-ink bg-nb-lime px-3 py-1.5 font-body text-sm font-semibold normal-case text-nb-ink shadow-nb-xs">{successMessage}</div>}
                    </DrawerTitle>
                </DrawerHeader>
                <div className="flex h-full flex-col items-center gap-4 overflow-y-auto px-5 py-7 text-nb-ink">
                    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">

                        <Input
                            type="text"
                            placeholder="Title"
                            className="nb-input h-12 w-full"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <Input
                            type="file"
                            className="nb-input h-12 w-full"
                            placeholder="Banner Image"
                            onChange={(e) => setBannerImage(e.target.files?.[0] || null)}
                        />
                    </div>
                    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">

                        <Input
                            type="text"
                            placeholder="Github URL"
                            className="nb-input h-12 w-full"
                            value={github_url}
                            onChange={(e) => setGithubURL(e.target.value)}
                        />
                        <Input
                            type="text"
                            placeholder="Live URL"
                            className="nb-input h-12 w-full"
                            value={live_url}
                            onChange={(e) => setLiveURL(e.target.value)}
                        />

                    </div>
                    <div className="grid w-full grid-cols-1 gap-4">

                        <Input
                            type="text"
                            className="nb-input h-12 w-full"
                            placeholder="Slug"
                            value={slug}
                            onChange={(e) => setSlug(e.target.value)}
                        />
                    </div>
                    <div className="grid w-full grid-cols-1 gap-4">

                        <Input
                            type="file"
                            multiple
                            className="nb-input h-12 w-full cursor-pointer border-dashed bg-nb-mint py-2 file:mr-3 file:rounded-full file:border-2 file:border-solid file:border-nb-ink file:bg-nb-paper file:px-3 file:font-bold file:text-nb-ink"
                            onChange={handleImageUpload}
                        />
                    </div>

                    {
                        galleryState.length > 0 && (
                            <div className="mt-3 grid w-full grid-cols-2 gap-4 sm:grid-cols-3">
                                {galleryState.map((image, index) => (
                                    <div key={index} className="relative group">
                                        <img
                                            src={image}
                                            alt="Uploaded preview"
                                            className="h-24 w-full rounded-xl border-3 border-nb-ink object-cover shadow-nb-xs"
                                        />
                                        <button
                                            aria-label="Remove image"
                                            className="nb-icon-btn absolute right-1.5 top-1.5 h-8 w-8 bg-nb-pop"
                                            onClick={() => handleImageDeleteGalary(index)}
                                        >
                                            <Trash />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )
                    }
                    {
                        uploadedImages.length > 0 && (

                            <div className="mt-3 grid w-full grid-cols-2 gap-4 sm:grid-cols-3">
                                {uploadedImages.map((image, index) => (
                                    <div key={index} className="relative group">
                                        <img
                                            src={URL.createObjectURL(image)}
                                            alt="Uploaded preview"
                                            className="h-24 w-full rounded-xl border-3 border-nb-ink object-cover shadow-nb-xs"
                                        />
                                        <button
                                            aria-label="Remove image"
                                            className="nb-icon-btn absolute right-1.5 top-1.5 h-8 w-8 bg-nb-pop"
                                            onClick={() => handleImageDelete(index)}
                                        >
                                            <Trash />
                                        </button>
                                    </div>
                                ))}
                            </div>

                        )
                    }

                    <InputTags value={tags} onChange={(updatedTags) => setTags(updatedTags)} />

                    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
                        <Input
                            type="text"
                            placeholder="Role (e.g. Full-Stack Developer)"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        />
                        <Input
                            type="text"
                            placeholder="Category (e.g. Client Website)"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        />
                    </div>
                    <Input
                        type="text"
                        value={description}
                        placeholder="One-line summary"
                        onChange={(e) => setDescription(e.target.value)}
                    />
                    <textarea
                        className={textareaClass}
                        placeholder="Problem: what did the client or users need?"
                        value={problem}
                        onChange={(e) => setProblem(e.target.value)}
                    />
                    <textarea
                        className={textareaClass}
                        placeholder="Approach: how did you build it?"
                        value={approach}
                        onChange={(e) => setApproach(e.target.value)}
                    />
                    <textarea
                        className={textareaClass}
                        placeholder="Outcome: where did it end up?"
                        value={outcome}
                        onChange={(e) => setOutcome(e.target.value)}
                    />
                    <InputTags
                        value={features}
                        placeholder="Add a key feature"
                        allowCommas
                        onChange={(updated) => setFeatures(updated)}
                    />
                    <InputTags
                        value={tech}
                        placeholder="Enter Tech Used"
                        onChange={(updatedTags) => setTech(updatedTags)}
                    />

                    <div className="mt-14 flex w-full justify-end gap-3 border-t-3 border-nb-ink pt-5">
                        <DrawerClose>
                            <button className="nb-btn nb-btn-light py-2">Cancel</button>
                        </DrawerClose>
                        <button
                            onClick={handleSubmit}
                            className="nb-btn nb-btn-primary py-2 disabled:opacity-60"
                            disabled={loading}
                        >
                            {isEdit ? (loading ? "Updating..." : "Update") : loading ? "Publishing..." : "Publish"}
                        </button>
                    </div>
                </div>
            </DrawerContent>
        </Drawer>
    );
}

export default ProjectDrawer;
