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
} from "@/app/_components/ui/icons";

import { BrandMark } from "../neo/BrandMark";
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
            className={`fixed inset-x-0 top-0 z-[10000] w-full border-b-3 border-nb-ink bg-nb-bg font-body text-nb-ink transition-[transform,box-shadow] duration-300 ${
                hidden ? "-translate-y-full" : "translate-y-0"
            } ${scrolled ? "shadow-[0_4px_0_var(--nb-ink)]" : ""}`}
        >
            <nav
                aria-label="Main"
                className={`flex w-full items-center justify-between gap-6 px-5 transition-[padding] duration-300 sm:px-10 ${
                    scrolled ? "py-2.5" : "py-4"
                }`}
            >
                {/* Brand */}
                <Link href="/" aria-label="Home" className="flex shrink-0 items-center">
                    <BrandMark className="h-14 w-14 sm:h-[62px] sm:w-[62px]" />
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
                                        className={`relative font-display text-lg font-semibold uppercase tracking-wide transition-colors duration-200 after:absolute after:-bottom-1.5 after:left-0 after:h-[4px] after:rounded-full after:bg-nb-primary after:transition-[width] after:duration-200 ${
                                            active
                                                ? "text-nb-primary-deep after:w-full"
                                                : "text-nb-ink after:w-0 hover:text-nb-primary-deep hover:after:w-full"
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
                        className="nb-btn nb-btn-primary group hidden gap-3 py-[5px] pl-5 pr-[5px] sm:inline-flex"
                    >
                        Let&apos;s talk
                        <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full border-2.5 border-nb-ink bg-nb-paper text-nb-ink transition-transform duration-300 group-hover:rotate-45">
                            <ArrowUpRight className="h-[19px] w-[19px]" />
                        </span>
                    </Link>

                    {/* Mobile menu */}
                    <Drawer direction="left">
                        <DrawerTrigger
                            aria-label="Open menu"
                            className="nb-icon-btn md:hidden"
                        >
                            <Menu className="h-5 w-5" />
                        </DrawerTrigger>

                        <DrawerContent className="nb-theme h-full min-w-[300px] max-w-[85vw] rounded-none border-0 border-r-3 border-nb-ink bg-nb-bg">
                            <div className="flex h-full flex-col p-5">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Image
                                            src="/images/icon.jpg"
                                            alt="Saif Ur Rehman"
                                            height={44}
                                            width={44}
                                            className="h-11 w-11 rounded-full border-3 border-nb-ink object-cover"
                                        />
                                        <div className="leading-tight">
                                            <DrawerTitle className="font-display text-base font-bold uppercase tracking-wide text-nb-ink">
                                                Saif Ur Rehman
                                            </DrawerTitle>
                                            <p className="text-xs font-medium text-nb-green">
                                                Available for work
                                            </p>
                                        </div>
                                    </div>
                                    <DrawerClose
                                        aria-label="Close menu"
                                        className="nb-icon-btn h-9 w-9"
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
                                                        className={`flex items-center gap-3 rounded-2xl border-3 px-4 py-3 font-display text-lg font-semibold uppercase tracking-wide transition-[transform,box-shadow,background-color] ${
                                                            active
                                                                ? "border-nb-ink bg-nb-primary text-white shadow-nb-sm"
                                                                : "border-transparent text-nb-ink hover:border-nb-ink hover:bg-nb-lavender"
                                                        }`}
                                                    >
                                                        <Icon
                                                            className="h-5 w-5"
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
                                        className="nb-btn nb-btn-ink mt-auto w-full py-3"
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
