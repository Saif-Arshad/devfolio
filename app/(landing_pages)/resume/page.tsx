import { FileUser } from '@/app/_components/ui/icons';
import React from 'react'
import { EXPERIENCES } from '@/app/_lib/experience';
function page() {
    const experiences = EXPERIENCES;


    return (
        <div className="flex flex-wrap w-full sm:px-5 lg:px-10 items-start mb-12 sm:mb-20">
            <a href={"/resume/Saif Ur Rehman Resume.pdf"} download={"/resume/Saif Ur Rehman Resume.pdf"}>
                <button className='nb-btn nb-btn-primary group fixed bottom-4 left-4 z-50 px-5'>
                    <FileUser className='h-5 w-5 me-2 group-hover:animate-shake' />
                    Download Resume</button>
            </a>
            <div className="  py-10 px-2 w-full sm:px-5">
                <div className="nb-card mx-auto max-w-4xl overflow-hidden bg-nb-paper">
                    <div aria-hidden="true" className="h-4 border-b-3 border-nb-ink bg-nb-lavender" />
                    <div className="p-5 text-nb-ink sm:p-8">
                        <div className="flex flex-col sm:flex-row gap-5 sm:items-center justify-between">
                            <div>
                                <h2 className="nb-display text-3xl sm:text-5xl">Saif Ur <span className="nb-hl-green">Rehman</span></h2>
                                <p className="mt-2 w-fit rounded-full border-2.5 border-nb-ink bg-nb-lime px-3 py-0.5 text-sm font-bold">Full Stack Engineer</p>
                            </div>
                            <div>
                                <p className="text-sm text-nb-ink/75">Phone: +92 3491797803</p>
                                <p className="text-sm text-nb-ink/75">Email: Saifarshad3344@gmail.com</p>
                                <p className="text-sm text-nb-ink/75">Location: Faisalabad, Pakistan</p>
                            </div>
                        </div>
                        <hr className="my-6 border-t-3 border-dashed border-nb-ink" />
                        <div>
                            <h3 className="mb-3 mt-2 w-fit rounded-md border-2.5 border-nb-ink bg-nb-pink px-3 py-0.5 font-display text-xl font-bold uppercase tracking-wide text-nb-ink shadow-nb-xs">Profile</h3>
                            <p className="text-sm leading-relaxed">Full Stack Software Engineer with 4+ years of experience building scalable, high-performance web applications using React, Next.js, Node.js, MongoDB, and TypeScript. Experienced in Agile environments, RESTful API design, cloud-based deployments, and modern UI frameworks. Strong focus on clean architecture, performance optimization, and delivering production-ready solutions aligned with business goals.</p>
                        </div>
                        <div className="mt-8">
                            <h3 className="mb-3 mt-2 w-fit rounded-md border-2.5 border-nb-ink bg-nb-pink px-3 py-0.5 font-display text-xl font-bold uppercase tracking-wide text-nb-ink shadow-nb-xs">Experience</h3>
                            {
                                experiences.map((item, index) => (
                                    <div key={index}>
                                        <h4 className="mt-4 text-base font-bold">{item.company}</h4>
                                        <p className="text-sm text-nb-ink/75">{item.title} | {item.date}</p>
                                        <ul className="list-disc list-inside text-sm mt-3 mb-2">

                                            {
                                                item.description.map((item: any, index: number) => (
                                                    <li key={index}>{item}</li>

                                                ))
                                            }

                                        </ul>
                                    </div>

                                ))
                            }

                        </div>

                        <div className="mt-8">
                            <h3 className="mb-3 mt-2 w-fit rounded-md border-2.5 border-nb-ink bg-nb-pink px-3 py-0.5 font-display text-xl font-bold uppercase tracking-wide text-nb-ink shadow-nb-xs">Qualification</h3>
                            <div className='flex flex-col gap-3 sm:flex-row sm:items-center justify-between mb-3'>
                                <div className='flex flex-col'>
                                    <strong>Bachelor in Computer Science</strong>
                                    GC University Of Faisalabad

                                </div>
                                <div className='flex flex-col'>
                                    Faisalabad, Pakistan
                                </div>
                            </div>
                            <div className='flex flex-col gap-3 sm:flex-row sm:items-center justify-between mb-3'>

                                <div className='flex flex-col'>
                                    <strong>Intermediate in Computer Science</strong>
                                    Dhariwal College
                                </div>
                                <div className='flex flex-col'>
                                    Faisalabad, Pakistan
                                </div>
                            </div>
                            <div className='flex flex-col gap-3 sm:flex-row sm:items-center justify-between mb-3'>

                                <div className='flex flex-col'>
                                    <strong>Secondary School Certificate (SSC) in Computer Science</strong>
                                    Dhariwal College
                                </div>
                                <div className='flex flex-col'>
                                    Faisalabad, Pakistan
                                </div>
                            </div>

                        </div>
                        <div className="mt-8">
                            <h3 className="mb-3 mt-2 w-fit rounded-md border-2.5 border-nb-ink bg-nb-pink px-3 py-0.5 font-display text-xl font-bold uppercase tracking-wide text-nb-ink shadow-nb-xs">Technical Skills</h3>
                            <ul className="list-disc list-inside text-sm">
                                <li><strong>Languages:</strong> JavaScript (ES6+), TypeScript, C++, HTML5</li>
                                <li><strong>Frontend:</strong> React.js, Next.js, Redux Toolkit, GSAP</li>
                                <li><strong>Backend:</strong> Node.js, Express.js, REST APIs</li>
                                <li><strong>Databases:</strong> MongoDB, PostgreSQL, SQLite</li>
                                <li><strong>Cloud & DevOps:</strong> AWS, AWS Lambda, API Gateway, Serverless Framework</li>
                                <li><strong>BaaS:</strong> Firebase, Supabase, Appwrite</li>
                                <li><strong>Payments:</strong> Stripe</li>
                                <li><strong>CMS:</strong> Strapi</li>
                                <li><strong>Styling:</strong> Tailwind CSS, CSS3, SCSS, Bootstrap, MUI, ShadCN</li>
                                <li><strong>Tools:</strong> Git, GitHub, Postman, Jira, Vite, VS Code</li>
                                <li><strong>Methodologies:</strong> Agile, Scrum</li>
                            </ul>
                        </div>


                    </div>
                </div>
            </div>

        </div>
    )
}

export default page