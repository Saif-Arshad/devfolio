"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight, Facebook, Github, Linkedin, Mail, Phone, Whatsapp } from "@/app/_components/ui/icons";
import { Magnetic } from "./megenet";
import { Doodle } from "../neo/Doodles";
import { BrandMark } from "../neo/BrandMark";
import { Sticker } from "../neo/SectionHeading";

const springOptions = { bounce: 0.1 };

const EMAIL = "saifarshad3344@gmail.com";

const contacts = [
    { label: EMAIL, href: `mailto:${EMAIL}`, icon: Mail },
    { label: "+92 349 1797803", href: "tel:+923491797803", icon: Phone },
    { label: "WhatsApp", href: "https://wa.me/923267146133", icon: Whatsapp, external: true },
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
        <footer className="relative z-20 mt-14 sm:mt-24 w-full overflow-hidden border-t-3 border-nb-ink bg-nb-lavender text-nb-ink">
            <Doodle kind="sparkle" className="right-[6%] top-10 w-10 sm:w-14" color="text-nb-pink" rotate={12} />
            <Doodle kind="star" className="left-[48%] top-8 hidden w-9 md:block" color="text-nb-primary" rotate={-10} delay={1.5} />
            <Doodle kind="squiggle" className="bottom-24 right-[30%] hidden w-16 lg:block" color="text-nb-green" delay={0.8} />
            <div className="relative z-10 px-5 sm:px-10">
                {/* Call to action */}
                <div className="flex flex-col items-start justify-between gap-8 border-b-3 border-nb-ink py-10 md:flex-row md:items-end sm:py-20">
                    <div>
                        <Sticker tilt={-3}>Have a project in mind?</Sticker>
                        <h2 className="nb-display mt-5 text-[2rem] sm:text-7xl">
                            Let&apos;s build something
                            <br />
                            <span className="nb-hl-purple">great</span> together.
                        </h2>
                    </div>
                    <Link
                        href="/contact-us"
                        className="nb-btn nb-btn-primary group shrink-0 gap-3 py-[5px] pl-5 pr-[5px] text-lg"
                    >
                        Let&apos;s talk
                        <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full border-2.5 border-nb-ink bg-nb-paper text-nb-ink transition-transform duration-300 group-hover:rotate-45">
                            <ArrowUpRight className="h-[19px] w-[19px]" />
                        </span>
                    </Link>
                </div>

                {/* Columns */}
                <div className="grid gap-12 py-10 sm:py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.4fr_1fr_1fr]">
                    <div>
                        <Link href="/" aria-label="Home" className="inline-block">
                            <BrandMark className="h-[72px] w-[72px]" />
                        </Link>
                        <p className="mt-5 max-w-sm font-medium text-nb-ink/80">
                            Full stack web &amp; mobile developer.
                        </p>
                        <a
                            href={`mailto:${EMAIL}`}
                            className="group mt-6 inline-flex items-center gap-2 text-lg font-semibold text-nb-ink"
                        >
                            <span className="break-all border-b-3 border-nb-primary pb-0.5 transition-colors group-hover:border-nb-ink">
                                {EMAIL}
                            </span>
                            <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                    </div>

                    <div>
                        <h3 className="font-display text-base font-bold uppercase tracking-wider text-nb-ink">Contact</h3>
                        <ul className="mt-5 flex flex-col gap-3">
                            {contacts.map(({ label, href, icon: Icon, external }) => {
                                const inner = (
                                    <>
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2.5 border-nb-ink bg-nb-paper shadow-nb-xs transition-colors duration-200 group-hover:bg-nb-lime">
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
                                                className="group inline-flex items-center gap-3 font-medium text-nb-ink transition-colors duration-200 hover:text-nb-primary-deep"
                                            >
                                                {inner}
                                            </a>
                                        ) : (
                                            <span className="group inline-flex items-center gap-3 font-medium text-nb-ink">{inner}</span>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    <nav aria-label="Footer">
                        <h3 className="font-display text-base font-bold uppercase tracking-wider text-nb-ink">Pages</h3>
                        <ul className="mt-3 grid grid-cols-2 gap-x-8">
                            {pages.map(({ title, link }) => {
                                const active = link === "/" ? currentPath === "/" : currentPath.startsWith(link);
                                return (
                                    <li key={link}>
                                        <Link
                                            href={link}
                                            aria-current={active ? "page" : undefined}
                                            className={`inline-flex min-h-[40px] items-center transition-colors duration-200 ${
                                                active ? "font-bold text-nb-primary-deep underline decoration-[3px] underline-offset-4" : "font-medium text-nb-ink hover:text-nb-primary-deep"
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
                        <h3 className="font-display text-base font-bold uppercase tracking-wider text-nb-ink">Socials</h3>
                        <ul className="mt-5 flex flex-col gap-3">
                            {socials.map(({ title, link, icon: Icon }) => (
                                <li key={title}>
                                    <a
                                        href={link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-center gap-3 font-medium text-nb-ink transition-colors duration-200 hover:text-nb-primary-deep"
                                    >
                                        <span className="flex h-9 w-9 items-center justify-center rounded-full border-2.5 border-nb-ink bg-nb-paper shadow-nb-xs transition-colors duration-200 group-hover:bg-nb-pink">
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
                <div className="flex flex-col-reverse items-start justify-between gap-4 border-t-3 border-nb-ink py-6 text-sm font-medium text-nb-ink/80 sm:flex-row sm:items-center">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
                        <Magnetic intensity={0.2} springOptions={springOptions} actionArea="global" range={200}>
                            <a href={`mailto:${EMAIL}`} className="flex min-h-[40px] items-center text-nb-ink/80 transition-colors hover:text-nb-ink">
                                Made with
                                <Magnetic intensity={0.1} springOptions={springOptions} actionArea="global" range={200}>
                                    <span className="px-1">❤️</span>
                                </Magnetic>
                                by
                                <span className="ml-1.5 font-bold text-nb-ink">Saif Ur Rehman</span>
                            </a>
                        </Magnetic>
                    </div>
                    <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        className="group inline-flex items-center gap-2 font-semibold text-nb-ink transition-colors duration-200"
                    >
                        Back to top
                        <span className="nb-icon-btn h-8 w-8 group-hover:bg-nb-lime">
                            <ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
                        </span>
                    </button>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
