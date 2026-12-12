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
import { FaTrash } from "react-icons/fa";

// Clear the cached project pages so changes show up right away.
const refreshProjectCache = () =>
    fetch("/api/revalidate-projects", { method: "POST" }).catch(() => {});

const textareaClass =
    "w-full min-h-[110px] rounded-xl bg-neutral-700 px-5 py-3 text-base md:text-sm placeholder:text-muted-foreground focus:outline-none";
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
            <DrawerContent className="min-w-[300px] md:min-w-[800px] h-full">
                <DrawerHeader>
                    <DrawerTitle className="flex items-center justify-between">
                        <span className="flex items-center gap-x-2">
                            <label className="inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={isFeatured}
                                    onChange={(e) => setIsFeatured(e.target.checked)}
                                    className="sr-only peer"
                                />
                                <div className="relative w-9 h-[22px] bg-gray-200 rounded-full peer dark:bg-gray-700 peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-green-500"></div>
                            </label>
                            Project Management
                        </span>

                        {errorMessage && <div className="text-red-500 text-sm mt-2">{errorMessage}</div>}
                        {successMessage && <div className="text-green-500 text-sm mt-2">{successMessage}</div>}
                    </DrawerTitle>
                </DrawerHeader>
                <div className="flex flex-col items-center gap-3 px-5 mt-5 py-7 h-full overflow-y-auto">
                    <div className="grid grid-cols-2 gap-3 w-full">

                        <Input
                            type="text"
                            placeholder="Title"
                            className="w-full"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <Input
                            type="file"
                            className="w-full"
                            placeholder="Banner Image"
                            onChange={(e) => setBannerImage(e.target.files?.[0] || null)}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-3 w-full">

                        <Input
                            type="text"
                            placeholder="Github URL"
                            className="w-full"
                            value={github_url}
                            onChange={(e) => setGithubURL(e.target.value)}
                        />
                        <Input
                            type="text"
                            placeholder="Live URL"
                            className="w-full"
                            value={live_url}
                            onChange={(e) => setLiveURL(e.target.value)}
                        />

                    </div>
                    <div className="grid grid-cols-1 gap-3 w-full">

                        <Input
                            type="text"
                            className="w-full"
                            placeholder="Slug"
                            value={slug}
                            onChange={(e) => setSlug(e.target.value)}
                        />
                    </div>
                    <div className="grid grid-cols-1 gap-3 w-full">

                        <Input
                            type="file"
                            multiple
                            className="w-full"
                            onChange={handleImageUpload}
                        />
                    </div>

                    {
                        galleryState.length > 0 && (
                            <div className="grid grid-cols-3 gap-4 mt-3 w-full">
                                {galleryState.map((image, index) => (
                                    <div key={index} className="relative group">
                                        <img
                                            src={image}
                                            alt="Uploaded preview"
                                            className="w-full h-24 object-cover rounded-md"
                                        />
                                        <button
                                            className="absolute top-1 right-1 text-red-500 hover:text-red-700"
                                            onClick={() => handleImageDeleteGalary(index)}
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )
                    }
                    {
                        uploadedImages.length > 0 && (

                            <div className="grid grid-cols-3 gap-4 mt-3 w-full">
                                {uploadedImages.map((image, index) => (
                                    <div key={index} className="relative group">
                                        <img
                                            src={URL.createObjectURL(image)}
                                            alt="Uploaded preview"
                                            className="w-full h-24 object-cover rounded-md"
                                        />
                                        <button
                                            className="absolute top-1 right-1 text-red-500 hover:text-red-700"
                                            onClick={() => handleImageDelete(index)}
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                ))}
                            </div>

                        )
                    }

                    <InputTags value={tags} onChange={(updatedTags) => setTags(updatedTags)} />

                    <div className="grid grid-cols-2 gap-3 w-full">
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

                    <div className="flex justify-end gap-3 mt-14 w-full">
                        <DrawerClose>
                            <button className="bg-slate-900 px-4 py-2 rounded-full">Cancel</button>
                        </DrawerClose>
                        <button
                            onClick={handleSubmit}
                            className="bg-primaryColor px-5 py-2 text-black rounded-full"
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
