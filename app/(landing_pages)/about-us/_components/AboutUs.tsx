"use client";

import GradualSpacing from '@/app/_components/ui/gradual-spacing';
import React from 'react';
import { motion, AnimatePresence, useInView } from "framer-motion";
import AboutFAQSection from './AboutFAQSection';

function AboutUs() {
    return (
        <>
        <section className="py-8 pt-12 sm:pt-20 relative z-10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column - About Company Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="nb-card rounded-2xl bg-nb-lavender p-8 nb-lift"
              >
                <div className="space-y-6">
                  {/* Who we are Badge */}
                  <div className="flex items-center gap-2 bg-nb-paper border-2.5 border-nb-ink rounded-full px-3 py-1.5  w-fit">
                    <p className="text-sm  font-normal text-nb-ink">
                      Who i am
                    </p>
                  </div>

                  {/* Main Heading */}
                  <div className="flex items-center gap-3">
                 
                    <h2 className="text-2xl  font-semibold text-nb-ink max-md:text-2xl">
                      About Saif
                    </h2>
                  </div>

                  {/* Description */}
                  <p className="text-nb-ink/80 text-base font-normal leading-relaxed lg:text-start sm:text-center">
                    I&apos;m Saif Ur Rehman, a
                    <span className="text-nb-primary-deep px-1.5">
                      Full Stack Engineer
                    </span>
                    with 4+ years of experience building scalable, high-performance web applications. I work across the entire stack —
                    <span className="text-nb-primary-deep px-1.5">
                      frontend
                    </span>
                    (crafting intuitive user experiences) and
                    <span className="text-nb-primary-deep px-1.5">
                      backend
                    </span>
                    (architecting robust systems).
                    <br /><br />
                    My expertise spans
                    <span className="text-nb-primary-deep px-1.5">
                      React, Next.js, Node.js, TypeScript,
                    </span>
                    and modern databases. I thrive in collaborative environments and love turning complex problems into elegant, production-ready solutions.
                  </p>
                </div>
              </motion.div>

              {/* Right Column - FAQ Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className=""
              >
                <AboutFAQSection />
              </motion.div>
            </div>
          </div>
        </section>
        {/* <section className="py-10 sm:py-14 px-4 sm:px-5 lg:px-10 relative xl:mr-0 lg:mr-5 mr-0">
            <div className="w-full  mx-auto">
                <div className="w-full justify-start items-center xl:gap-12 gap-10 grid lg:grid-cols-2 grid-cols-1">
                    <div className="w-full justify-center items-start flex">
                        <div className="w-full h-full relative">
                            <img
                                className="sm:mt-5 w-full h-full rounded-3xl object-cover"
                                src="/images/icons/Developer activity-bro.png"
                                alt="About Us image"
                            />
                        </div>
                    </div>
                    <div className="w-full flex-col justify-center lg:items-start items-center gap-10 inline-flex">
                        <div className="w-full flex-col justify-center items-start gap-8 flex">
                            <div className="flex-col justify-start lg:items-start items-center gap-4 flex">
                                <h6 className="text-nb-ink/80 text-base font-normal leading-relaxed">About Me</h6>
                                <div className="w-full flex-col justify-start lg:items-start items-center gap-3 flex">
                                    <h2
                                        className="text-nb-ink/80 text-3xl sm:text-4xl font-bold font-manrope leading-normal lg:text-start sm:text-center">
                                        Let’s create something amazing together! 🚀</h2>
                                  
                                </div>
                            </div>
                            <div className="w-full flex-col justify-center items-start gap-6 flex">
                                <div className="w-full justify-start items-center gap-8 grid md:grid-cols-2 grid-cols-1">
                                    <div
                                        className="w-full h-full p-3.5 rounded-2xl bg-nb-lavender border-2.5 border-nb-ink transition-all duration-700 ease-in-out flex-col justify-start items-start gap-2.5 inline-flex"
                                    >
                                        <h4 className="text-nb-ink/80 text-2xl font-bold font-manrope leading-9">Quality Solutions</h4>
                                        <p className="text-nb-ink/80 text-base font-normal leading-relaxed">
                                            Expertise in delivering top-quality solutions
                                        </p>
                                    </div>
                                    <div
                                        className="w-full h-full p-3.5 rounded-2xl bg-nb-lavender border-2.5 border-nb-ink transition-all duration-700 ease-in-out flex-col justify-start items-start gap-2.5 inline-flex"

                                    >
                                        <h4 className="text-nb-ink/80 text-2xl font-bold font-manrope leading-9">50+ Projects</h4>
                                        <p className="text-nb-ink/80 text-base font-normal leading-relaxed">
                                            Successfully Delivered with Excellence
                                        </p>
                                    </div>
                                </div>
                                <div className="w-full h-full justify-start items-center gap-8 grid grid-cols-1">
                                    <div
                                        className="w-full h-full p-3.5 rounded-2xl bg-nb-lavender border-2.5 border-nb-ink transition-all duration-700 ease-in-out flex-col justify-start items-start gap-2.5 inline-flex"

                                    >
                                        <h4 className="text-nb-ink/80 text-2xl font-bold font-manrope leading-9">100% Happy Clients</h4>
                                        <p className="text-nb-ink/80 text-base font-normal leading-relaxed">
                                            Reflecting Our Commitment to Satisfaction.  We believe in building strong relationships and delivering exceptional results that exceed expectations.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section> */}
        </>
    
    );
}

export default AboutUs;
