import Link from 'next/link';
import React from 'react';
import { Doodle } from './_components/neo/Doodles';
const NotFoundPage = () => {
    return (
        <main className="nb-theme relative z-50 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-4">
            <Doodle kind="sparkle" className="left-[10%] top-[16%] w-12 sm:w-16" color="text-nb-lime" rotate={-10} />
            <Doodle kind="star" className="right-[12%] top-[22%] w-12 sm:w-14" color="text-nb-primary" rotate={12} delay={1.2} />
            <Doodle kind="squiggle" className="bottom-[18%] left-[16%] hidden w-20 sm:block" color="text-nb-pop" delay={0.6} />
            <Doodle kind="circle" className="bottom-[20%] right-[14%] w-14 sm:w-16" color="text-nb-green" motion="spin" />
            <div className="relative z-10 flex flex-col items-center">
                <h1 className="nb-display text-[9rem] leading-none tracking-tight sm:text-[14rem]">404</h1>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div
                        className="nb-sticker whitespace-nowrap text-base sm:text-lg"
                        style={{ ["--nb-tilt" as string]: "12deg" }}
                    >
                        Page Not Found
                    </div>
                </div>
            </div>
            <Link href={"/"} className="nb-btn nb-btn-primary relative z-10 mt-8 px-8 py-3 text-base">
                Go Home
            </Link>
        </main>
    )
};

export default NotFoundPage;
