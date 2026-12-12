import FirstAbout from "@/app/_components/home/hero-section";
import Skills from "./about-us/_components/Skills";
import FeatureProjects from "@/app/_components/home/feature-projects";
import LatestPost from "@/app/_components/home/latest-post";
import Faqs from "@/app/_components/home/Faqs";
import WhatWeDo from "./about-us/_components/what-we-do";
import About from "@/app/_components/home/About";
import Services from "@/app/_components/home/Services";

export default function Home() {
  return (
    <>
      <FirstAbout />
      <div className='flex w-full flex-col items-center overflow-hidden border-y-3 border-nb-ink bg-nb-lime py-6 mt-8 sm:py-8 sm:mt-16'>
        <Skills />
      </div>
      <About />
      <Services />
      <FeatureProjects />
      <LatestPost />
      <Faqs />
      <WhatWeDo />
    </>
  );
}
