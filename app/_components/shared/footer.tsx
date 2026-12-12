"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight, Facebook, Github, Linkedin, Mail, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Magnetic } from "./megenet";

const springOptions = { bounce: 0.1 };

const EMAIL = "saifarshad3344@gmail.com";

const contacts = [
    { label: EMAIL, href: `mailto:${EMAIL}`, icon: Mail },
    { label: "+92 349 1797803", href: "tel:+923491797803", icon: Phone },
    { label: "WhatsApp", href: "https://wa.me/923267146133", icon: FaWhatsapp, external: true },
];

const pages = [
    { title: "Home", link: "/" },
    { title: "About", link: "/about-us" },
    { title: "Work", link: "/work" },
    { title: "Articles", link: "/articles" },
    { title: "Resume", link: "/resume" },
    { title: "Contact", link: "/contact-us" },
];

const socials = [
    { title: "GitHub", link: "http://github.com/Saif-Arshad/", icon: Github },
    { title: "LinkedIn", link: "https://www.linkedin.com/in/saif-rehman-professional/", icon: Linkedin },
    {
        title: "Facebook",
        link: "https://web.facebook.com/people/Saif-Ur-Rehman/pfbid02q6ZGZtrjSpcQkGtcLpccSVxc12BNcS2rUPHwB5FkvYF33de2thQGbeL66SmCVMw9l/",
        icon: Facebook,
    },
];

function Footer() {
    const currentPath = usePathname() ?? "/";

    return (
        <footer className="relative z-20 mt-24 w-full border-t border-white/10 bg-neutral-950/60 backdrop-blur-xl">
            <div className="px-5 sm:px-10">
                {/* Call to action */}
                <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 py-14 md:flex-row md:items-end sm:py-20">
                    <div>
                        <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                            Have a project in mind?
                        </p>
                        <h2 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-6xl">
                            Let&apos;s build something
                            <br />
                            great together.
                        </h2>
                    </div>
                    <Link
                        href="/contact-us"
                        className="group flex shrink-0 items-center gap-3 rounded-full bg-white py-[5px] pl-5 pr-[5px] text-[17px] font-medium text-neutral-950 transition-colors duration-200 hover:bg-neutral-200"
                    >
                        Let&apos;s talk
                        <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-neutral-950 text-white transition-transform duration-300 group-hover:rotate-45">
                            <ArrowUpRight className="h-[19px] w-[19px]" />
                        </span>
                    </Link>
                </div>

                {/* Columns */}
                <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.4fr_1fr_1fr]">
                    <div>
                        <Link href="/" aria-label="Home" className="inline-block">
                            <img
                                src="/images/logo.png"
                                alt="Saif Ur Rehman"
                                className="h-12 w-auto object-contain transition-opacity duration-200 hover:opacity-80"
                            />
                        </Link>
                        <p className="mt-5 max-w-sm text-neutral-400">
                            Full stack web &amp; mobile developer.
                        </p>
                        <a
                            href={`mailto:${EMAIL}`}
                            className="group mt-6 inline-flex items-center gap-2 text-lg font-medium text-white"
                        >
                            <span className="border-b border-white/20 pb-0.5 transition-colors group-hover:border-white">
                                {EMAIL}
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-neutral-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                        </a>
                    </div>

                    <div>
                        <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">Contact</h3>
                        <ul className="mt-5 flex flex-col gap-3">
                            {contacts.map(({ label, href, icon: Icon, external }) => {
                                const inner = (
                                    <>
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 transition-colors duration-200 group-hover:border-white/30 group-hover:bg-white/5">
                                            <Icon className="h-4 w-4" />
                                        </span>
                                        <span className="break-all">{label}</span>
                                    </>
                                );
                                return (
                                    <li key={label}>
                                        {href ? (
                                            <a
                                                href={href}
                                                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                                className="group inline-flex items-center gap-3 text-neutral-400 transition-colors duration-200 hover:text-white"
                                            >
                                                {inner}
                                            </a>
                                        ) : (
                                            <span className="group inline-flex items-center gap-3 text-neutral-400">{inner}</span>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    <nav aria-label="Footer">
                        <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">Pages</h3>
                        <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3">
                            {pages.map(({ title, link }) => {
                                const active = link === "/" ? currentPath === "/" : currentPath.startsWith(link);
                                return (
                                    <li key={link}>
                                        <Link
                                            href={link}
                                            aria-current={active ? "page" : undefined}
                                            className={`transition-colors duration-200 ${
                                                active ? "text-white" : "text-neutral-400 hover:text-white"
                                            }`}
                                        >
                                            {title}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    <div>
                        <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">Socials</h3>
                        <ul className="mt-5 flex flex-col gap-3">
                            {socials.map(({ title, link, icon: Icon }) => (
                                <li key={title}>
                                    <a
                                        href={link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-center gap-3 text-neutral-400 transition-colors duration-200 hover:text-white"
                                    >
                                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-colors duration-200 group-hover:border-white/30 group-hover:bg-white/5">
                                            <Icon className="h-4 w-4" />
                                        </span>
                                        {title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-white/10 py-6 text-sm text-neutral-500 sm:flex-row sm:items-center">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
                        <Magnetic intensity={0.2} springOptions={springOptions} actionArea="global" range={200}>
                            <a href={`mailto:${EMAIL}`} className="flex items-center text-neutral-400 transition-colors hover:text-white">
                                Made with
                                <Magnetic intensity={0.1} springOptions={springOptions} actionArea="global" range={200}>
                                    <span className="px-1">❤️</span>
                                </Magnetic>
                                by
                                <span className="ml-1.5 font-semibold text-white">Saif Ur Rehman</span>
                            </a>
                        </Magnetic>
                    </div>
                    <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        className="group inline-flex items-center gap-2 transition-colors duration-200 hover:text-white"
                    >
                        Back to top
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 transition-colors duration-200 group-hover:border-white/30">
                            <ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
                        </span>
                    </button>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
