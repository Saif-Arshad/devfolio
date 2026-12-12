"use client"; // Required in Next.js (App Router) for client-side interactions like fetch, useState, etc.

import React, { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Whatsapp } from "@/app/_components/ui/icons";
import { BriefcaseBusinessIcon, Mail, Phone, Send } from "@/app/_components/ui/icons";
import { SiGmail } from "react-icons/si";
import { Doodle } from "@/app/_components/neo/Doodles";
import { LetterReveal } from "@/app/_components/neo/LetterReveal";
import { Reveal } from "@/app/_components/neo/Reveal";
import { Hl, Sticker } from "@/app/_components/neo/SectionHeading";
import { BrandMark } from "@/app/_components/neo/BrandMark";

const SOCIAL_BG = ["bg-nb-lavender", "bg-nb-lime", "bg-nb-mint", "bg-nb-pink"];
const INFO_BG = ["bg-nb-mint", "bg-nb-pink", "bg-nb-lime"];
const FIELD = "nb-input mt-1 block";
const LABEL = "mb-2 block font-display text-sm font-bold uppercase tracking-wider text-nb-ink";
const TILE_TITLE = "font-display text-xl font-bold uppercase tracking-wide text-nb-ink";

/** Bordered white square that holds a contact-method icon. */
function IconTile({ children }: { children: React.ReactNode }) {
    return (
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-3 border-nb-ink bg-nb-paper shadow-nb-xs">
            {children}
        </span>
    );
}

export default function Page({ searchParams }: any) {
    const params = searchParams
    const { service } = params
    const socials = [
        {
            name: "LinkedIn",
            link: "https://www.linkedin.com/in/saif-rehman-professional/",
            bgColor: "#0077B5",
            textColor: "#FFFFFF",
            icon: <Linkedin className="sm:h-5 sm:w-5 h-4 w-4 group-hover:animate-shake" />,
        },
        {
            name: "GitHub",
            link: "https://github.com/Saif-Arshad",
            bgColor: "#181717",
            textColor: "#FFFFFF",
            icon: <Github className="sm:h-5 sm:w-5 h-4 w-4 group-hover:animate-shake" />,
        },
        {
            name: "WhatsApp",
            link: "https://wa.me/+923267146133",
            bgColor: "#108e3e",
            textColor: "#FFFFFF",
            icon: <Whatsapp className="sm:h-5 sm:w-5 h-4 w-4 group-hover:animate-shake" />,
        },
        // {
        //     name: "Fiverr",
        //     link: "https://www.fiverr.com/saifurrehman360",
        //     bgColor: "#118750",
        //     textColor: "#FFFFFF",
        //     icon: (
        //         <svg
        //             fill="#000000"
        //             viewBox="-2.5 -2 24 24"
        //             xmlns="http://www.w3.org/2000/svg"
        //             preserveAspectRatio="xMinYMin"
        //             className="sm:h-5 sm:w-5 h-4 w-4 group-hover:animate-shake"
        //         >
        //             <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        //             <g
        //                 id="SVGRepo_tracerCarrier"
        //                 strokeLinecap="round"
        //                 strokeLinejoin="round"
        //             ></g>
        //             <g id="SVGRepo_iconCarrier">
        //                 <path d="M16.25 16.25v-10h-10v-.625c0-1.034.841-1.875 1.875-1.875H10V0H8.125A5.632 5.632 0 0 0 2.5 5.625v.625H0V10h2.5v6.25H0V20h8.75v-3.75h-2.5V10h6.285v6.25H10V20h8.75v-3.75h-2.5z"></path>
        //                 <circle cx="14.375" cy="1.875" r="1.875"></circle>
        //             </g>
        //         </svg>
        //     ),
        // },
        // {
        //     name: 'Gmail',
        //     link: 'mailto:saifarshad3344@gmail.com',
        //     bgColor: '#D14836',
        //     textColor: '#FFFFFF',
        //     icon: <SiGmail className="sm:h-5 sm:w-5 h-4 w-4 group-hover:animate-shake" />
        // }
    ];

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [userMessage, setUserMessage] = useState("");
    const contactRef = useRef<HTMLDivElement>(null);
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!firstName.trim() || !email.trim() || !userMessage.trim()) {
            setErrorMessage("Please fill out the required fields (Name, Email, Message).");
            setSuccessMessage(null);
            return;
        }

        setLoading(true);
        setErrorMessage(null);
        setSuccessMessage(null);

        try {
            const response = await fetch("/api/contact-page", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    firstName,
                    lastName,
                    email,
                    message: userMessage,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Something went wrong");
            }

            setSuccessMessage(
                "Message sent successfully! Saif will surely see the mail in a few minutes and get back to you."
            );
            setFirstName("");
            setLastName("");
            setEmail("");
            setUserMessage("");
        } catch (err: any) {
            setErrorMessage(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (service && userMessage.length == 0) {
            setUserMessage(service)
            setErrorMessage("Please fill out the required fields (Name and Email)")
            contactRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [service])

    return (
        <div className="my-7 w-full px-4 lg:px-10 xl:px-20">
            {/* ── Header ───────────────────────────────────────── */}
            <header className="relative mx-auto max-w-7xl pb-4">
                <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                    <Doodle kind="sparkle" className="right-2 top-2 w-12 sm:right-10 sm:w-16" color="text-nb-pink" rotate={-8} />
                    <Doodle kind="squiggle" className="right-[30%] top-12 hidden w-20 md:block" color="text-nb-primary" delay={1} />
                    <Doodle kind="star" className="bottom-2 right-[12%] hidden w-10 lg:block" color="text-nb-green" rotate={14} delay={0.6} />
                </div>
                <Sticker tilt={-2}>Say hello</Sticker>
                <LetterReveal
                    as="h1"
                    text="Contact Us"
                    wordClassName={{ 1: "nb-hl-green" }}
                    className="nb-display relative z-10 mb-4 mt-5 text-[4rem] sm:text-8xl lg:text-9xl"
                />
                <p className="relative z-10 max-w-xl text-lg font-medium text-nb-ink/80">Get in touch with me via social media or send me an email.</p>
            </header>

            {/* ── Postcard + contact tiles ─────────────────────── */}
            <div className="mx-auto mt-10 grid max-w-7xl items-start gap-8 pb-2 pr-2 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
                {/* Postcard form */}
                <Reveal>
                    <div className="nb-card relative bg-nb-lavender p-5 sm:p-8">
                        {/* Stamp */}
                        <div
                            aria-hidden
                            className="absolute right-4 top-4 rotate-6 rounded-lg border-3 border-dashed border-nb-ink bg-nb-pink p-2 shadow-nb-xs sm:right-6 sm:top-6"
                        >
                            <BrandMark animate="hover" className="h-11 w-11 sm:h-14 sm:w-14" />
                        </div>

                        <h2 className="nb-display mb-3 pr-20 text-3xl sm:pr-24 sm:text-5xl">Send me a <Hl tone="purple">message</Hl></h2>
                        <p className="max-w-xl pr-2 font-medium text-nb-ink/80">
                            My inbox is always open. Whether you have a question or just want to
                            talk more about your projects! Feel free to mail me about any relevant
                            job updates.
                        </p>

                        <div aria-hidden className="my-6 border-t-3 border-dashed border-nb-ink" />

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div ref={contactRef} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="contact-first-name" className={LABEL}>
                                        First Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="contact-first-name"
                                        placeholder="First Name"
                                        className={FIELD}
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="contact-last-name" className={LABEL}>
                                        Last Name
                                    </label>
                                    <input
                                        type="text"
                                        id="contact-last-name"
                                        placeholder="Last Name"
                                        className={FIELD}
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="contact-email" className={LABEL}>
                                    Email *
                                </label>
                                <input
                                    type="email"
                                    id="contact-email"
                                    placeholder="Email"
                                    className={FIELD}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                            <div>
                                <label htmlFor="contact-message" className={LABEL}>
                                    Message *
                                </label>
                                <textarea
                                    id="contact-message"
                                    placeholder="Message"
                                    rows={6}
                                    className={`${FIELD} resize-y`}
                                    value={userMessage}
                                    onChange={(e) => setUserMessage(e.target.value)}
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="nb-btn nb-btn-primary group mt-2 w-full py-3.5 text-lg disabled:pointer-events-none disabled:opacity-60"
                            >
                                {loading ? (
                                    <>
                                        <Send className="h-5 w-5 animate-spin" />
                                        Send
                                    </>
                                ) : (
                                    <>
                                        <Send className="h-5 w-5 group-hover:animate-shake" />
                                        Send
                                    </>
                                )}
                            </button>

                            {errorMessage && (
                                <p role="alert" className="rounded-xl border-2.5 border-nb-ink bg-nb-pink px-4 py-2 text-sm font-semibold text-nb-ink shadow-nb-xs">{errorMessage}</p>
                            )}
                            {successMessage && (
                                <p role="status" className="rounded-xl border-2.5 border-nb-ink bg-nb-lime px-4 py-2 text-sm font-semibold text-nb-ink shadow-nb-xs">{successMessage}</p>
                            )}
                        </form>
                    </div>
                </Reveal>

                {/* Contact method tiles */}
                <div className="flex flex-col gap-6">
                    <Reveal index={1}>
                        <a href="tel:+92491797803" className={`nb-card nb-lift group flex gap-4 p-5 text-nb-ink ${INFO_BG[0]}`}>
                            <IconTile><Phone className="h-5 w-5 group-hover:animate-shake" /></IconTile>
                            <div className="min-w-0">
                                <h3 className={TILE_TITLE}>Contact</h3>
                                <p className="mt-1 text-sm font-medium text-nb-ink/75">Talk to us and see how we can work</p>
                                <p className="mt-2 break-words font-bold">+92-3491797803</p>
                            </div>
                        </a>
                    </Reveal>

                    <Reveal index={2}>
                        <a href="mailto:Saifarshad3344@gmail.com" className={`nb-card nb-lift group flex gap-4 p-5 text-nb-ink ${INFO_BG[1]}`}>
                            <IconTile><Mail className="h-5 w-5 group-hover:animate-shake" /></IconTile>
                            <div className="min-w-0">
                                <h3 className={TILE_TITLE}>Email</h3>
                                <p className="mt-1 text-sm font-medium text-nb-ink/75">We&apos;re usually replying within 1-2 Hours</p>
                                <p className="mt-2 break-all font-bold">Saifarshad3344@gmail.com</p>
                            </div>
                        </a>
                    </Reveal>

                    <Reveal index={3}>
                        <div className={`nb-card group flex gap-4 p-5 text-nb-ink ${INFO_BG[2]}`}>
                            <IconTile><BriefcaseBusinessIcon className="h-5 w-5 group-hover:animate-shake" /></IconTile>
                            <div className="min-w-0">
                                <h3 className={TILE_TITLE}>Working Hours</h3>
                                <p className="mt-2 font-semibold">
                                    Mon to Sat - 12 am to 12 pm
                                    <br />
                                    Sunday - 11 am to 5 pm
                                </p>
                            </div>
                        </div>
                    </Reveal>

                    {/* Social links */}
                    <Reveal index={4}>
                        <div className="nb-card bg-nb-peach p-5">
                            <ul className="grid grid-cols-1 gap-3 xs:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                                {socials.map((social, i) => (
                                    <li key={social.name}>
                                        <a
                                            href={social.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`nb-btn group w-full px-3 py-2 text-sm text-nb-ink ${SOCIAL_BG[i % SOCIAL_BG.length]}`}
                                        >
                                            {social.icon}
                                            <span>{social.name}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                </div>
            </div>
        </div>
    );
}
