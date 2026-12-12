'use client'
import React, { useRef } from 'react'
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Doodle } from "@/app/_components/neo/Doodles";
import { Hl } from "@/app/_components/neo/SectionHeading";
import { Reveal } from "@/app/_components/neo/Reveal";

// Fast GradualSpacing component for quick typing animation
function GradualSpacing({
    text = "Latest Articles",
    delay = 0.015,
    duration = 0.15,
    className = "nb-display text-4xl sm:text-6xl"
}: {
    text: string;
    delay?: number;
    duration?: number;
    className?: string;
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <div className="flex flex-wrap ">
            <AnimatePresence>
                {text.split("").map((char, i) => (
                    <motion.span
                        ref={ref}
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{
                            duration: duration,
                            delay: i * delay,
                            ease: "easeOut"
                        }}
                        className={className}
                    >
                        {char === " " ? <span>&nbsp;</span> : char}
                    </motion.span>
                ))}
            </AnimatePresence>
        </div>
    );
}

interface Service {
  title: string;
  description: string;
  serviceDetailsDescription: string;
}

interface ServiceDetailsProps {
  service: Service;
}

const ServiceDetails = ({ service }: ServiceDetailsProps) => {
    return (
        <div className='relative mt-12 sm:mt-16 flex justify-center overflow-hidden border-y-3 border-nb-ink bg-nb-peach py-12 sm:py-20'>
            <Doodle kind="squiggle" className="left-[5%] top-10 hidden w-16 md:block" color="text-nb-primary" delay={0.4} />
            <Doodle kind="sparkle" className="bottom-8 right-[6%] w-10 sm:w-12" color="text-nb-lime" rotate={-10} delay={1} />
            <div className="relative z-10 w-full space-y-6 max-w-6xl px-5 sm:px-6 flex flex-col justify-center items-center text-center">
                {/* Service Details Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    viewport={{ once: true }}
                    className="nb-sticker w-fit"
                    style={{ ["--nb-tilt" as string]: "3deg" }}
                >
                    <p>
                        Service Details
                    </p>
                </motion.div>

                {/* Main Heading */}
                <Reveal>
                    <h2 className="nb-display text-center text-3xl sm:text-6xl">
                        What We Do for <Hl tone="purple">{service.title}</Hl>
                    </h2>
                </Reveal>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="max-w-4xl font-medium leading-relaxed text-nb-ink/90 md:text-[22px]"
                >
                    {service.serviceDetailsDescription}
                </motion.p>

            </div>
        </div>
    )
}

export default ServiceDetails;