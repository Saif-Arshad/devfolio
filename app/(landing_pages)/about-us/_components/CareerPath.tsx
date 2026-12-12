import React from "react";
import { Briefcase } from "@/app/_components/ui/icons";

export const experiences = [
    // {
    //     role: "Full Stack Engineer",
    //     location: "Remote, United Kingdom - Part Time",
    //     startDate: "2025-01-01",
    //     endDate: "Present",
    //     image: "/company/rubicons.png",
    // },
    {
        role: "Full Stack AI Engineer",
        location: "Islamabad, Pakistan - Full Time (Promoted)",
        startDate: "2026-06-01",
        endDate: "Present",
        image: "/company/devconst.avif",
    },
    {
        role: "Backend Engineer",
        location: "Islamabad, Pakistan - Full Time",
        startDate: "2024-12-01",
        endDate: "2026-06-01",
        image: "/company/devconst.avif",
    },

    {
        role: "Full Stack Developer",
        location: "Faisalabad, Pakistan - Part Time",
        startDate: "2024-12-01",
        endDate: "Present",
        image: "/company/fuzion_dev.png",
    },
    {
        role: "MERN Stack Developer",
        location: "Faisalabad, Pakistan - Full Time",
        startDate: "2024-08-01",
        endDate: "2024-12-01",
        image: "/company/devshine_logo.jpeg",
    },
    {
        role: "Junior MERN Stack Developer",
        location: "Faisalabad, Pakistan - Full Time",
        startDate: "2023-12-01",
        endDate: "2024-08-01",
        image: "/company/devontix.jpg",
    },
    {
        role: "Web Developer",
        location: "Faisalabad, Pakistan - Training & Internship",
        startDate: "2023-01-01",
        endDate: "2023-11-01",
        image: "/company/weversity.png",
    },
];



const CareerPath = () => {
    return (
        <section className="py-10 sm:py-14 px-4 sm:px-5 lg:px-10 relative xl:mr-0 lg:mr-5 mr-0">
            <div className="w-full mx-auto">
                <div className="w-full justify-between sm:items-center flex flex-col sm:flex-row border-b border-nb-ink border-dashed pb-4">
                    <div className="flex-col justify-start flex">
                        <h2 className="text-nb-ink/80 text-3xl flex items-center font-semibold font-manrope leading-normal lg:text-start sm:text-center">
                            <Briefcase className="mr-1" /> Career Path
                        </h2>
                        <div className="max-w-5xl text-sm ml-1 md:flex-row md:items-center">
                            <span>
                                My professional journey into the world of coding has always been a reflection of my belief that{' '}
                                <strong className="text-nb-primary-deep">experience ≠ the number of years you’ve worked in a job</strong>.
                            </span>
                            <span>
                                It’s about the growth, learning, and contributions that shape a developer.
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col w-full md:w-11/12 mx-auto mt-10">
                    {experiences.map((experience, index) => {
                        return (
                            <React.Fragment key={index}>
                                <div
                                    className={`w-full rounded-xl flex flex-col xs:flex-row sm:items-center gap-6 sm:gap-10 p-3 sm:p-5 nb-card bg-nb-mint ${index === 0 ? "border-dashed" : ""
                                        }`}
                                >
                                    <div className="h-[50px] w-[60px]">
                                        <img
                                            src={experience.image}
                                            alt={experience.role}
                                            className="h-full w-full object-cover rounded-md"
                                        />
                                    </div>
                                    <div className="flex flex-col sm:flex-row justify-between w-full">
                                        <div className="flex flex-col gap-1 w-full sm:w-[70%]">
                                            <h4 className="text-nb-ink font-medium">{experience.role}</h4>
                                            <p className="text-nb-ink/70 text-sm">{experience.location}</p>
                                            <p className="text-nb-ink/70 flex sm:hidden  sm:text-nb-ink/80 text-sm">
                                                {new Date(experience.startDate).toLocaleDateString("en-US", {
                                                    year: "numeric",
                                                    month: "short",
                                                })}{" "}
                                                - {experience.endDate === "Present" ? "Present" :
                                                    new Date(experience.endDate).toLocaleDateString("en-US", {
                                                        year: "numeric",
                                                        month: "short",
                                                    })}
                                            </p>
                                        </div>
                                        <div className="flex-col hidden sm:flex items-end gap-1">
                                            <p className="text-nb-ink/70   sm:text-nb-ink/80 text-sm">
                                                {new Date(experience.startDate).toLocaleDateString("en-US", {
                                                    year: "numeric",
                                                    month: "short",
                                                })}{" "}
                                                - {experience.endDate === "Present" ? "Present" :
                                                    new Date(experience.endDate).toLocaleDateString("en-US", {
                                                        year: "numeric",
                                                        month: "short",
                                                    })}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                {index < experiences.length - 1 && (
                                    <div className="px-12">
                                        <svg
                                            width="2"
                                            height="27"
                                            viewBox="0 0 2 27"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M1 0L1 27"
                                                stroke="var(--nb-green)"
                                                strokeWidth="2"
                                                strokeDasharray="4 4"
                                            />
                                        </svg>
                                    </div>
                                )}
                            </React.Fragment>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default CareerPath;
