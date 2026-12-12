import Link from 'next/link'
import React from 'react'
import { Sticker } from '@/app/_components/neo/SectionHeading'
import { Doodle } from '@/app/_components/neo/Doodles'

function page() {
    return (
        <div
            className='relative flex min-h-[90vh] flex-col items-center justify-center gap-10 overflow-hidden px-4 py-12 text-nb-ink sm:flex-row'
        >
            <Doodle kind="sparkle" className="left-[8%] top-12 hidden w-14 sm:block" color="text-nb-lime" rotate={-10} />
            <Doodle kind="star" className="bottom-16 right-[10%] hidden w-12 sm:block" color="text-nb-primary" rotate={12} delay={1} />
            <Doodle kind="squiggle" className="right-[18%] top-16 hidden w-20 md:block" color="text-nb-pop" delay={0.6} />
            <div className="absolute left-1/2 top-8 -translate-x-1/2"><Sticker tilt={-3}>Dashboard</Sticker></div>
            <Link href="/dashboard/articles">
                <div className='nb-card nb-lift relative z-10 flex h-[200px] w-[min(300px,85vw)] items-center justify-center bg-nb-mint font-display text-3xl font-bold uppercase tracking-tight'>
                    Manage Articles
                </div>
            </Link>
            <Link href="/dashboard/work">
                <div className='nb-card nb-lift relative z-10 flex h-[200px] w-[min(300px,85vw)] items-center justify-center bg-nb-peach font-display text-3xl font-bold uppercase tracking-tight'>

                    Manage Projects
                </div>
            </Link>


        </div>
    )
}

export default page