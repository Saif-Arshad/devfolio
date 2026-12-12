"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

// Each FAQ card gets its own flat pastel.
const PASTELS = ["bg-nb-lavender", "bg-nb-lime", "bg-nb-pink", "bg-nb-mint", "bg-nb-peach"];

// GradualSpacing component for heading animation
function GradualSpacing({ text = "Ask Us Anything?" }: { text: string }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <div className="flex flex-wrap justify-center max-w-2xl">
            <AnimatePresence>
                {text.split("").map((char, i) => (
                    <motion.span
                        ref={ref}
                        key={i}
                        initial={{ opacity: 0, x: -18 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        exit="hidden"
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                            className="nb-display text-[2.1rem] sm:text-5xl max-md:text-3xl"
                    >
                        {char === " " ? <span>&nbsp;</span> : char}
                    </motion.span>
                ))}
            </AnimatePresence>
        </div>
    );
}

interface FAQItem {
    id: string;
    question: string;
    answer: string;
}


interface Service {
  title: string;
  faqs: Array<{
    id: string;
    question: string;
    answer: string;
  }>;
}

interface FAQSectionProps {
  service: Service;
}

const FAQSection: React.FC<FAQSectionProps> = ({ service }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="max-w-6xl relative flex flex-col items-center justify-center w-full px-5 py-10 sm:px-6 sm:py-16 mx-auto">
            <div className="flex flex-col items-center justify-start gap-11 max-w-6xl w-full mx-auto">
                
                <div className="grid sm:grid-cols-2 gap-5 w-full" style={{ alignItems: 'start', gridAutoRows: 'max-content' }}>
                    {service.faqs.map((faq, index) => (
                        <motion.div
                            key={faq.id}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.8,
                                delay: index * 0.1,
                                ease: "easeOut",
                            }}
                            viewport={{ once: true }}
                            className={`nb-card nb-lift w-full cursor-pointer overflow-hidden rounded-2xl ${PASTELS[index % PASTELS.length]}`}
                            onClick={() => toggleFAQ(index)}
                        >
                            <div className="flex items-center justify-between gap-3 px-5 py-4">
                                <p className="flex-1 text-left text-sm font-bold leading-snug text-nb-ink md:text-base">
                                    {faq.question}
                                </p>
                                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border-2.5 border-nb-ink bg-nb-paper shadow-nb-xs">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 256 256"
                                        className={`h-4 w-4 fill-nb-ink transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""
                                            }`}
                                    >
                                        <g>
                                            <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path>
                                        </g>
                                    </svg>
                                </div>
                            </div>
                            <AnimatePresence initial={false}>
                                {openIndex === index && (
                                    <motion.div
                                        key="content"
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="mx-5 mb-4 border-t-2.5 border-dashed border-nb-ink pt-3 text-sm font-medium leading-relaxed text-nb-ink/90 md:text-base"
                                    >
                                        {faq.answer}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default FAQSection;