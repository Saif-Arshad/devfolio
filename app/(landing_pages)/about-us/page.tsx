import AboutIntro from "./_components/AboutIntro";
import Companies from "./_components/Companies";
import Skills from "./_components/Skills";
import Experience from "./_components/Experience";
import Education from "./_components/Education";
import Principles from "./_components/Principles";
import ProcessSteps from "./_components/ProcessSteps";
import Tools from "@/app/_components/home/Tools";

export default function AboutPage() {
    return (
        <div className="pb-10">
            <AboutIntro />
            <Companies />
            <Experience />
            <Education />
            <div className="mt-16 sm:mt-28 flex w-full flex-col items-center">
                <Skills />
            </div>
            <Tools />
            <Principles />
            <ProcessSteps />
        </div>
    );
}
