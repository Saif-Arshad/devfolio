"use client";

import {
  Database,
  Globe,
  Palette,
  Server,
  Smartphone,
  Handshake,
  Zap,
  TrendingUp,
  ArrowUpRight,
} from "@/app/_components/ui/icons";
import React, { useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useInView as useInViewObserver } from "react-intersection-observer";
import Link from "next/link";

function GradualSpacing({ text = "What we are offering" }: { text: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div className="flex flex-wrap justify-center max-w-[580px]">
      <AnimatePresence>
        {text.split("").map((char, i) => (
          <motion.span
            ref={ref}
            key={i}
            initial={{ opacity: 0, x: -18 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            exit="hidden"
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="text-nb-ink font-display font-normal leading-[120%] text-[32px] sm:text-[40px]  lg:text-[56px] max-md:text-2xl"
            style={{ fontWeight: "590" }}
          >
            {char === " " ? <span>&nbsp;</span> : char}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}

// Animation variant for cards
const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// Animation variant for heading
const headingVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

function AnimatedCard({ children }: any) {
  const { ref, inView } = useInViewObserver({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      // @ts-ignore
      variants={cardVariants}
    >
      {children}
    </motion.div>
  );
}

// Each service card gets its own flat pastel.
const PASTEL: Record<string, string> = {
  mobile: "bg-nb-mint",
  web: "bg-nb-peach",
  saas: "bg-nb-lavender",
  design: "bg-nb-pink",
  cms: "bg-nb-lime",
};

function Services2() {
  const { ref, inView } = useInViewObserver({
    triggerOnce: true,
    threshold: 0.2,
  });

  const data = [
    {
        id:"mobile",
      icon: <Smartphone size={24} />,
      title: "Mobile Development",
      detail:
        "Build scalable, high-performance mobile apps to reach users on the devices they use most.",
      tech: [
        {
          name: "React",
          image: "/images/react.png",
        },
        // {
        //   name: "Swift",
        //   image: "/images/swift.png",
        // },
        {
          name: "iOS",
          image: "/images/ios.png",
        },
        {
          name: "Android",
          image: "/images/andriod.png",
        },
        {
          name: "Flutter",
          image: "/images/flutter.png",
        },
      ],
    },
    {
        id:"web",

      icon: <Globe size={24} />,
      title: "Website Development",
      detail:
        "Create fast, responsive, and conversion-focused websites that deliver strong digital presence and user trust.",
      tech: [
        {
          name: "CSS",
          image: "/images/css.png",
        },
        {
          name: "HTML",
          image: "/images/html.png",
        },
        {
          name: "Python",
          image: "/images/python.png",
        },
        {
          name: "React",
          image: "/images/react.png",
        },
        {
          name: "JavaScript",
          image: "/images/js.png",
        },
      ],
    },
    {
        id:"saas",

      icon: <Server size={24} />,
      title: "SaaS Applications",
      detail:
        "Launch powerful SaaS platforms with flexible architecture to serve users at scale and drive recurring revenue.",
      tech: [
        {
          name: "Docker",
          image: "/images/docker.png",
        },
        {
          name: "Typescript",
          image: "/images/typescript.png",
        },
        {
          name: "React",
          image: "/images/react.png",
        },
        {
          name: "Node.js",
          image: "/images/node.png",
        },
        {
          name: "Postgresql",
          image: "/images/postgresql.png",
        },
      ],
    },
    {
        id:"design",

      icon: <Palette size={24} />,
      title: "UIUX Design",
      detail:
        "Transform complex ideas into intuitive, user-friendly interfaces that boost engagement and retention.",
      tech: [
        {
          name: "Figma",
          image: "/images/figma.png",
        },
        {
          name: "Illustrator",
          image: "/images/Illustrator.png",
        },
        {
          name: "Framer",
          image: "/images/framer.png",
        },
      ],
    },
    {
        id:"cms",

      icon: <Database size={24} />,
      title: "CMS Development",
      detail:
        "Control over your website content with a custom or CMS-based solution tailored for easy updates and growth.",
      tech: [
     
        {
          name: "Shopify",
          image: "/images/shopify.png",
        },
        {
          name: "Ecommerce",
          image: "/images/ecommerce.png",
        },
        {
          name: "Framer",
          image: "/images/framer.png",
        },
        {
          name: "Wordpress",
          image: "/images/wordpress.png",
        },
      ],
    },
  ];

  const featureBadges = [
    {
      icon: <Handshake className="w-5 h-5" />,
      text: "Expert Collaboration",
    },
    {
      icon: <Zap className="w-5 h-5" />,
      text: "Seamless Integration",
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      text: "Scalable Solutions",
    },
  ];

  return (
    <div className="max-w-[1140px]  z-20 relative flex flex-col items-center  justify-center  w-full p-4 sm:p-6 md:p-10 mx-auto">
      <div className="w-full gap-4 md:gap-6 flex flex-col">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full">
          {data.slice(0, 2).map((service, i) => (
                <Link href={`/services/${service.id}`} className="block rounded-[var(--nb-radius-card)]">

            <AnimatedCard key={i}>
              <motion.div
                className={`nb-card nb-lift h-full w-full p-5 md:p-7 ${PASTEL[service.id]}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center pb-2 justify-between">

                <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-xl border-3 border-nb-ink bg-nb-paper text-nb-ink shadow-nb-xs">
                  {service.icon}
                </div>
                <Link href={`/services/${service.id}`}>
                <span className="nb-icon-btn"><ArrowUpRight size={22} /></span>
                </Link>
                </div>
                <h2 className="nb-display mt-4 text-2xl md:text-3xl">
                  {service.title}
                </h2>
                    <p className="mt-3 text-sm font-medium text-nb-ink/85 md:text-base">
                  {service.detail}
                </p>
                <div className="flex flex-wrap gap-4 md:gap-6 pt-4 md:pt-6">
                  {service.tech.map((tech, j) => (
                    <div key={j} className="flex flex-col gap-1.5 items-center">
                      <img
                        src={tech.image}
                        alt={tech.name}
                        className="h-10 w-10 rounded-xl border-2.5 border-nb-ink bg-nb-paper object-contain p-1.5 md:h-11 md:w-11"
                        title={tech.name}
                      />
                      <h4 className="text-xs font-semibold text-nb-ink">{tech.name}</h4>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatedCard>
            </Link>

          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2  gap-4 md:gap-6 w-full">
          {data.slice(2,4).map((service, i) => (
                <Link href={`/services/${service.id}`} className="block rounded-[var(--nb-radius-card)]">

            <AnimatedCard key={i + 2}>
              <motion.div
                className={`nb-card nb-lift h-full w-full p-5 md:p-7 ${PASTEL[service.id]}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                 <div className="flex items-center pb-2 justify-between">

<div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-xl border-3 border-nb-ink bg-nb-paper text-nb-ink shadow-nb-xs">
  {service.icon}
</div>
<Link href={`/services/${service.id}`}>
<span className="nb-icon-btn"><ArrowUpRight size={22} /></span>
</Link>
</div>
                <h2 className="nb-display mt-4 text-2xl md:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-3 text-sm font-medium text-nb-ink/85 md:text-base">
                  {service.detail}
                </p>
                <div className="flex flex-wrap gap-3 md:gap-4 pt-4 md:pt-6">
                  {service.tech.map((tech, j) => (
                    <div key={j} className="flex flex-col gap-1.5 items-center">
                      <img
                        src={tech.image}
                        alt={tech.name}
                        className="h-10 w-10 rounded-xl border-2.5 border-nb-ink bg-nb-paper object-contain p-1.5 md:h-11 md:w-11"
                        title={tech.name}
                      />
                      <h4 className="text-xs font-semibold text-nb-ink">{tech.name}</h4>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatedCard>
            </Link>
          ))}
        </div>
        <div className="grid grid-cols-1   gap-4 md:gap-6 w-full">
          {data.slice(4).map((service, i) => (
                <Link href={`/services/${service.id}`} className="block rounded-[var(--nb-radius-card)]">

            <AnimatedCard key={i + 2}>
              <motion.div
                className={`nb-card nb-lift h-full w-full p-5 md:p-7 ${PASTEL[service.id]}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
              >
               <div className="flex items-center pb-2 justify-between">

<div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-xl border-3 border-nb-ink bg-nb-paper text-nb-ink shadow-nb-xs">
  {service.icon}
</div>
<Link href={`/services/${service.id}`}>
<span className="nb-icon-btn"><ArrowUpRight size={22} /></span>
</Link>
</div>
                <h2 className="nb-display mt-4 text-2xl md:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-3 text-sm font-medium text-nb-ink/85 md:text-base">
                  {service.detail}
                </p>
                <div className="flex flex-wrap gap-3 md:gap-4 pt-4 md:pt-6">
                  {service.tech.map((tech, j) => (
                    <div key={j} className="flex flex-col gap-1.5 items-center">
                      <img
                        src={tech.image}
                        alt={tech.name}
                        className="h-10 w-10 rounded-xl border-2.5 border-nb-ink bg-nb-paper object-contain p-1.5 md:h-11 md:w-11"
                        title={tech.name}
                      />
                      <h4 className="text-xs font-semibold text-nb-ink">{tech.name}</h4>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatedCard>
            </Link>
          ))}
        </div>
      </div>

     
    </div>
  );
}

export default Services2;
