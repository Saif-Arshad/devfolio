"use client"

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
    ArrowUpRight,
    BriefcaseBusiness,
    FileUser,
    Home,
    Menu,
    NotebookPen,
    UserRound,
    X,
} from "lucide-react";

import { Drawer, DrawerClose, DrawerContent, DrawerTitle, DrawerTrigger } from "../ui/drawer";

const links = [
    { title: "Home", link: "/", icon: Home },
    { title: "About", link: "/about-us", icon: UserRound },
    { title: "Work", link: "/work", icon: BriefcaseBusiness },
    { title: "Articles", link: "/articles", icon: NotebookPen },
    { title: "Resume", link: "/resume", icon: FileUser },
];

const isActive = (path: string, link: string) =>
    link === "/" ? path === "/" : path === link || path.startsWith(`${link}/`);

const ResponsiveNavbar = () => {
    const currentPath = usePathname() ?? "/";
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);

    // Slide away while scrolling down; come back as soon as the user scrolls up.
    useEffect(() => {
        let lastY = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 24);
            if (y < 100) setHidden(false);
            else if (Math.abs(y - lastY) > 5) setHidden(y > lastY);
            lastY = y;
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const activeLink = links.find((l) => isActive(currentPath, l.link))?.link ?? null;

    return (
        <header
            className={`fixed inset-x-0 top-0 z-[10000] w-full transition-[transform,background-color,box-shadow] duration-300 ${
                hidden ? "-translate-y-full" : "translate-y-0"
            } ${
                scrolled
                    ? "bg-neutral-950/80 shadow-[0_8px_30px_rgba(0,0,0,0.4)] backdrop-blur-xl"
                    : "bg-transparent"
            }`}
        >
            <nav
                aria-label="Main"
                className={`flex w-full items-center justify-between gap-6 px-5 transition-[padding] duration-300 sm:px-10 ${
                    scrolled ? "py-3" : "py-5"
                }`}
            >
                {/* Brand */}
                <Link href="/" aria-label="Home" className="flex shrink-0 items-center">
                    <img
                        src="/images/logo.png"
                        alt="Saif Ur Rehman"
                        className="h-[38px] w-auto object-contain sm:h-12 transition-opacity duration-200 hover:opacity-80"
                    />
                </Link>

                <div className="flex items-center gap-8 lg:gap-12">
                    {/* Desktop links */}
                    <ul className="hidden items-center gap-5 md:flex lg:gap-7">
                        {links.map(({ title, link }) => {
                            const active = link === activeLink;
                            return (
                                <li key={link}>
                                    <Link
                                        href={link}
                                        aria-current={active ? "page" : undefined}
                                        className={`text-[17px] font-medium transition-colors duration-200 ${
                                            active ? "text-white" : "text-neutral-300 hover:text-white"
                                        }`}
                                    >
                                        {title}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <Link
                        href="/contact-us"
                        className="group hidden items-center gap-3 rounded-full bg-white py-[5px] pl-5 pr-[5px] text-[17px] font-medium text-neutral-950 transition-colors duration-200 hover:bg-neutral-200 sm:flex"
                    >
                        Let&apos;s talk
                        <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-neutral-950 text-white transition-transform duration-300 group-hover:rotate-45">
                            <ArrowUpRight className="h-[19px] w-[19px]" />
                        </span>
                    </Link>

                    {/* Mobile menu */}
                    <Drawer direction="left">
                        <DrawerTrigger
                            aria-label="Open menu"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white transition-colors hover:bg-white/10 md:hidden"
                        >
                            <Menu className="h-5 w-5" />
                        </DrawerTrigger>

                        <DrawerContent className="h-full min-w-[300px] max-w-[85vw] border-r border-white/10 bg-neutral-950">
                            <div className="flex h-full flex-col p-5">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Image
                                            src="/images/icon.jpg"
                                            alt="Saif Ur Rehman"
                                            height={44}
                                            width={44}
                                            className="h-11 w-11 rounded-full object-cover ring-2 ring-primaryColor/40"
                                        />
                                        <div className="leading-tight">
                                            <DrawerTitle className="text-sm font-semibold text-white">
                                                Saif Ur Rehman
                                            </DrawerTitle>
                                            <p className="text-xs text-neutral-400">
                                                Available for work
                                            </p>
                                        </div>
                                    </div>
                                    <DrawerClose
                                        aria-label="Close menu"
                                        className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
                                    >
                                        <X className="h-5 w-5" />
                                    </DrawerClose>
                                </div>

                                <ul className="mt-10 flex flex-col gap-1">
                                    {links.map(({ title, link, icon: Icon }) => {
                                        const active = link === activeLink;
                                        return (
                                            <li key={link}>
                                                <DrawerClose asChild>
                                                    <Link
                                                        href={link}
                                                        aria-current={active ? "page" : undefined}
                                                        className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                                                            active
                                                                ? "bg-white/[0.07] text-white"
                                                                : "text-neutral-400 hover:bg-white/[0.04] hover:text-white"
                                                        }`}
                                                    >
                                                        <Icon
                                                            className={`h-5 w-5 ${active ? "text-primaryColor" : ""}`}
                                                        />
                                                        {title}
                                                    </Link>
                                                </DrawerClose>
                                            </li>
                                        );
                                    })}
                                </ul>

                                <DrawerClose asChild>
                                    <Link
                                        href="/contact-us"
                                        className="mt-auto flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-base font-medium text-neutral-950 transition hover:bg-neutral-200"
                                    >
                                        Let&apos;s talk
                                        <ArrowUpRight className="h-5 w-5" />
                                    </Link>
                                </DrawerClose>
                            </div>
                        </DrawerContent>
                    </Drawer>
                </div>
                </div>
            </nav>
        </header>
    );
};

export default ResponsiveNavbar;
