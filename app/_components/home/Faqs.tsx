// @ts-nocheck
"use client";

import React from "react";
import {
    Accordion,
    AccordionContainer,
    AccordionHeader,
    AccordionItem,
    AccordionPanel,
    AccordionWrapper,
} from "../ui/accordion";
import Link from "next/link";
import { ArrowRight, CircleArrowOutUpRightIcon } from "@/app/_components/ui/icons";
import { Doodle } from "../neo/Doodles";
import { Hl, Sticker } from "../neo/SectionHeading";
import { Reveal } from "../neo/Reveal";

function Faqs() {
    const leftSideFAQs = [
        {
            id: "item-1",
            question: "What do you build as an Agentic AI Engineer?",
            answer:
                "AI agents that plan and use tools, LLM-powered features, RAG chatbots over your own data, and automations that take repetitive work off your team.",
        },
        {
            id: "item-2",
            question: "What's your tech stack?",
            answer:
                "For AI: LangChain, LangGraph, MCP, OpenAI, Claude and vector databases for RAG. For the product around it: Next.js, React, Node.js, TypeScript, PostgreSQL and MongoDB.",
        },
        {
            id: "item-3",
            question: "Can you add AI to my existing product?",
            answer:
                "Yes. I integrate LLMs and agents into existing codebases, from a single smart feature to a full assistant, without rebuilding what already works.",
        },
        {
            id: "item-4",
            question: "How do you keep AI reliable and affordable?",
            answer:
                "Grounding answers with RAG, structured outputs, guardrails and evaluations, plus caching and the right model choice to keep latency and token costs predictable.",
        },
    ];

    const rightSideFAQs = [
        {
            id: "item-5",
            question: "Do you work remotely?",
            answer:
                "Yes! I'm comfortable working remotely and collaborating across different time zones.",
        },
        {
            id: "item-6",
            question: "How do you handle communication?",
            answer:
                "I provide regular updates, maintain clear documentation, and ensure smooth collaboration throughout.",
        },
        {
            id: "item-7",
            question: "What's your availability?",
            answer:
                "I'm currently open to new projects and collaborations. Let's discuss your timeline!",
        },
        {
            id: "item-8",
            question: "How can I contact you?",
            answer:
                "Feel free to reach out via email or LinkedIn. I'd love to connect!",
        },
    ];

    return (
        <section className="relative flex flex-col items-center justify-center overflow-hidden border-y-3 border-nb-ink bg-nb-pink px-4 py-12 sm:py-20 md:px-10 lg:px-14">
            <Doodle kind="sparkle" className="left-[3%] top-8 hidden w-10 md:block" color="text-nb-primary" rotate={8} />
            <Doodle kind="circle" className="bottom-8 right-[3%] hidden w-16 lg:block" color="text-nb-pop" motion="spin" />
            <Reveal className='relative z-10 flex mb-10 sm:mb-14 flex-col-reverse sm:flex-row sm:items-end gap-4 justify-between w-full border-b-3 border-dashed border-nb-ink pb-6'>
                <div>
                <Sticker tilt={-2}>FAQ</Sticker>
                <h3 className="nb-display mt-5 text-3xl sm:text-6xl">
                    <Hl tone="purple">FAQ's.</Hl>
                    <span className="mt-3 block font-body text-base font-medium normal-case tracking-normal text-nb-ink/80">
                        Quick answers about working with me.
                    </span>
                </h3>
                </div>

                <Link href={`/contact-us`} className='hidden sm:block sm:self-auto'>
                    <button className='nb-btn nb-btn-primary group'>
                        <CircleArrowOutUpRightIcon className='h-4 w-4 sm:hidden' />
                        Get in Touch
                    </button>
                </Link>
            </Reveal>
            <AccordionContainer className="relative z-10 md:grid-cols-2 grid-cols-1 w-full">
                <AccordionWrapper>
                    <Accordion >
                        {leftSideFAQs.map((faq) => (
                            <AccordionItem key={faq.id} value={faq.id}>
                                <AccordionHeader className="2xl:text-base text-sm">
                                    {faq.question}
                                </AccordionHeader>
                                <AccordionPanel className="2xl:text-base text-sm">
                                    {faq.answer}
                                </AccordionPanel>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </AccordionWrapper>
                <AccordionWrapper>
                    <Accordion >
                        {rightSideFAQs.map((faq) => (
                            <AccordionItem key={faq.id} value={faq.id}>
                                <AccordionHeader className="2xl:text-base text-sm">
                                    {faq.question}
                                </AccordionHeader>
                                <AccordionPanel className="2xl:text-base text-sm">
                                    {faq.answer}
                                </AccordionPanel>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </AccordionWrapper>
            </AccordionContainer>
        </section>
    );
}

export default Faqs;
