import SocialLinks from '@/app/_components/buttons/Social'
import React from 'react'
import { Doodle } from '@/app/_components/neo/Doodles'

function WhatWeDo() {
    return (
        <section className='px-4 sm:px-6 lg:px-10 py-12 sm:py-16'>
            <div className='nb-card relative overflow-hidden bg-nb-lime'>
                {/* Decorative doodles */}
                <Doodle kind="sparkle" className="right-[6%] top-8 w-12 sm:w-20" color="text-nb-paper" rotate={-10} />
                <Doodle kind="star" className="bottom-10 right-[18%] hidden w-14 md:block" color="text-nb-primary" rotate={14} delay={1.2} />
                <Doodle kind="squiggle" className="right-[10%] top-[55%] hidden w-20 lg:block" color="text-nb-green" delay={0.6} />
                
                <div className='relative z-10 px-5 py-7 sm:p-10 lg:p-14'>
                    <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8'>
                        {/* Left content */}
                        <div className='flex-1 max-w-2xl'>
                            <div className='mb-5 inline-flex items-center gap-2 rounded-full border-2.5 border-nb-ink bg-nb-paper px-4 py-2 shadow-nb-xs'>
                                <span className="relative flex h-3 w-3">
                                    <span className="btn-ping"></span>
                                    <span className="btn-ping_dot"></span>
                                </span>
                                <span className='text-sm font-bold text-nb-ink'>Open to collaborate</span>
                            </div>

                            <h2 className="nb-display mb-5 text-[2rem] leading-[1.05] sm:mb-6 sm:text-6xl sm:leading-[0.95] lg:text-7xl">
                                Let&apos;s Build Something{' '}
                                <span className='nb-hl-purple'>
                                    Amazing
                                </span>{' '}
                                Together
                            </h2>

                            <p className='mb-4 text-[15px] font-medium leading-relaxed text-nb-ink sm:text-lg'>
                                I specialize in building scalable, high-performance web applications. 
                                Whether it&apos;s a new product from scratch or improving an existing system. I&apos;m here to help.
                            </p>

                            <p className='text-sm leading-relaxed text-nb-ink/80 sm:text-base'>
                                Let&apos;s connect and discuss how we can work together to bring your ideas to life 
                                and create something extraordinary.
                            </p>

                            <SocialLinks />
                        </div>

                      
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WhatWeDo