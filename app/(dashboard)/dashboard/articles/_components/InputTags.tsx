"use client"

import { XIcon } from "@/app/_components/ui/icons";
import React, { useState } from "react";

type InputTagsProps = {
    value: string[];
    placeholder?: string;
    onChange: (updatedTags: string[]) => void;
    // Allow commas inside an entry (e.g. full sentences) instead of using them as a separator.
    allowCommas?: boolean;
};

function InputTags({ value, onChange, placeholder, allowCommas }: InputTagsProps) {
    const [pendingDataPoint, setPendingDataPoint] = useState("");

    const addPendingDataPoint = () => {
        if (pendingDataPoint.trim() && !value.includes(pendingDataPoint.trim())) {
            onChange([...value, pendingDataPoint.trim()]);
            setPendingDataPoint("");
        }
    };

    const removeTag = (tagToRemove: string) => {
        onChange(value.filter((tag) => tag !== tagToRemove));
    };

    return (
        <div className="w-full">
            <div className="flex gap-2">
                <input
                    type="text"
                    value={pendingDataPoint}
                    onChange={(e) => setPendingDataPoint(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" || (e.key === "," && !allowCommas)) {
                            e.preventDefault();
                            addPendingDataPoint();
                        }
                    }}
                    placeholder={`${placeholder ? placeholder : "Enter a tag"}`}
                    className="nb-input min-w-0 flex-grow py-2"
                />
                <button
                    type="button"
                    onClick={addPendingDataPoint}
                    className="nb-btn nb-btn-primary shrink-0 px-5 py-2"
                >
                    Add
                </button>
            </div>
            {
                value.length > 0 &&
                <div className="my-1 mt-3 flex flex-wrap gap-2">
                    {value.length > 0 ? (
                        value.map((tag, index) => (
                            <div
                                key={index}
                                className="nb-badge justify-center px-3 py-1.5 text-sm capitalize"
                            >
                                {tag}
                                <button
                                    type="button"
                                    onClick={() => removeTag(tag)}
                                    aria-label={`Remove ${tag}`}
                                    className="ml-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-nb-ink bg-nb-paper text-nb-ink"
                                >
                                    <XIcon className="h-3 w-3" />
                                </button>
                            </div>
                        ))
                    ) : (
                        <p className="text-sm text-nb-ink/70">No tags added.</p>
                    )}
                </div>
            }




        </div>
    );
}

export default InputTags;
