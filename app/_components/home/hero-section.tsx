"use client"
import React from 'react'
import { LetterReveal } from '../neo/LetterReveal'
import { Doodle } from '../neo/Doodles'
import { TypeAnimation } from 'react-type-animation'
import SocialLinks from '../buttons/Social'
import { useReducedMotion } from 'framer-motion'
import { logoutUser } from '@/app/_lib/auth'


export default function FirstAbout() {
    const reduceMotion = useReducedMotion()
    const logoutCurrentUser = async () => {
        await logoutUser();
    }
    return (
        <section className="relative flex h-full w-full flex-wrap overflow-hidden pb-6">
            {/* Decoration: hand-drawn doodles, never over the copy on small screens */}
            <Doodle kind="sparkle" className="right-[6%] top-4 w-12 sm:w-16 lg:right-[10%] lg:top-10 lg:w-24" color="text-nb-lime" rotate={-8} />
            <Doodle kind="star" className="right-[22%] top-[38%] hidden w-14 lg:block" color="text-nb-primary" rotate={14} delay={1.2} />
            <Doodle kind="squiggle" className="bottom-10 right-[8%] hidden w-24 md:block" color="text-nb-pop" rotate={-6} delay={0.6} />
            <Doodle kind="circle" className="right-[14%] top-[58%] hidden w-20 lg:block" color="text-nb-green" motion="spin" />
            <Doodle kind="sparkle" className="right-[30%] top-6 hidden w-8 xl:block" color="text-nb-pink" rotate={20} delay={2} />

            {/* <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4a90e22e_1px,transparent_1px),linear-gradient(to_bottom,#4a90e22e_1px,transparent_1px)] bg-[size:22px_30px]"></div> */}

            <div className="relative z-10 mt-7 flex h-full w-full flex-col px-4 sm:px-5 lg:w-9/12 lg:px-10 xl:w-8/12">
                <h3 className="nb-sticker w-fit text-base md:text-lg" style={{ ["--nb-tilt" as string]: "-3deg" }}>Hi

                    <span className="waving-hand">👋</span>
                    , I am


                </h3>
                <div className='flex flex-col items-start'>

                    <LetterReveal
                        className="nb-display mt-5 flex-nowrap whitespace-nowrap leading-[0.9] md:my-3 text-[length:min(calc((100vw_-_40px)/7.2),5.5rem)] sm:text-[length:min(calc((100vw_-_48px)/7.2),6rem)] lg:text-[length:min(calc((75vw_-_88px)/7.2),8rem)] xl:text-[length:min(calc((66.6vw_-_88px)/7.2),8rem)]"
                        text="Saif Ur Rehman"
                        wordClassName={{ 2: "nb-hl-green" }}
                    />
                    <h3 className="mt-3 inline-flex min-h-[2rem] items-center text-lg font-bold text-nb-ink sm:min-h-[2.5rem] sm:text-2xl">
                        {reduceMotion ? (
                            <span>Agentic AI Developer</span>
                        ) : (
                            <TypeAnimation
                                sequence={[
                                    'Agentic AI Developer', 2000,
                                    'Full Stack Engineer', 2000,
                                    'Mobile App Developer', 2000,
                                    'Database Management', 2000,
                                ]}
                                wrapper="span"
                                speed={55}
                                deletionSpeed={70}
                                cursor={true}
                                repeat={Infinity}
                                className="nb-typewriter"
                            />
                        )}
                    </h3>
                </div>
                <div className=''>

                    <p className="mt-8 font-medium text-nb-ink sm:text-lg">
                        <span onClick={logoutCurrentUser}>
                            🚀
                        </span> {" "}
                        A passionate Software Developer based in Faislabad,
                        Pakistan

                        .
                    </p>
               
                  
                    <p className="mt-4 max-w-3xl leading-relaxed text-nb-ink/90 sm:text-lg">
  🤖 I'm an{" "}
  <span className="mx-0.5 rounded-md bg-nb-lime px-1.5 font-bold text-nb-ink">Agentic AI Engineer</span> building{" "}
  <span className="mx-0.5 rounded-md bg-nb-lime px-1.5 font-bold text-nb-ink">AI agents</span>,{" "}
  <span className="mx-0.5 rounded-md bg-nb-lime px-1.5 font-bold text-nb-ink">LLM-powered apps</span> and{" "}
  <span className="mx-0.5 rounded-md bg-nb-lime px-1.5 font-bold text-nb-ink">RAG pipelines</span> with{" "}
  <span className="mx-0.5 rounded-md bg-nb-lime px-1.5 font-bold text-nb-ink">LangChain</span>,{" "}
  <span className="mx-0.5 rounded-md bg-nb-lime px-1.5 font-bold text-nb-ink">LangGraph</span> and{" "}
  <span className="mx-0.5 rounded-md bg-nb-lime px-1.5 font-bold text-nb-ink">MCP</span>,
  backed by solid full-stack roots. I take full ownership of projects from idea to deployment,
  ensuring everything runs smoothly and efficiently.
</p>



                    <SocialLinks minimal />
                </div>
            </div>


        </section>
    )
}
