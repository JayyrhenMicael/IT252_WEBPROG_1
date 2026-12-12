import { ArrowRight, FolderGit2, Briefcase, Sparkles } from "lucide-react";
import { profileImage } from "../data/portfolioData";

export default function Hero() {
    return (
        <section className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto overflow-hidden">
            {/* Subtle ambient gold glow behind the hero section */}
            <div className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />

            <div className="grid lg:grid-cols-12 gap-12 items-center">
                {/* Left Column: Executive Intro & Call-To-Action Buttons */}
                <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-medium tracking-wider uppercase mb-6">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>BSIT • Cloud Services Specialist Track</span>
                    </div>

                    <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-stone-900 dark:text-white mb-6 leading-[1.1]">
                        Architecting{" "}
                        <span className="bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 bg-clip-text text-transparent">
              Cloud & Web
            </span>{" "}
                        Experiences.
                    </h1>

                    <p className="text-base sm:text-lg text-stone-600 dark:text-neutral-400 max-w-xl mb-8 leading-relaxed">
                        I’m <strong className="text-stone-900 dark:text-white font-semibold">Jayyrhen Labine Micael</strong>, a 2nd-year Information Technology student at Asia Pacific College crafting high-precision interfaces, cloud infrastructure, and full-stack systems.
                    </p>

                    <div className="flex flex-wrap gap-3.5">
                        <a
                            href="#projects"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-neutral-950 font-semibold text-sm shadow-lg shadow-amber-500/20 transition"
                        >
                            View Portfolio <ArrowRight className="w-4 h-4" />
                        </a>
                        <a
                            href="https://github.com/JayyrhenMicael"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-stone-300 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 hover:border-amber-500/50 text-sm font-medium transition"
                        >
                            <FolderGit2 className="w-4 h-4 text-amber-500" /> GitHub
                        </a>
                        <a
                            href="https://www.linkedin.com/in/jayyrhen-micael-45bbb0377/"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-stone-300 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 hover:border-amber-500/50 text-sm font-medium transition"
                        >
                            <Briefcase className="w-4 h-4 text-amber-500" /> LinkedIn
                        </a>
                    </div>
                </div>

                {/* Right Column: Gold-Framed Portrait Card with Live Status Badge */}
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                    <div className="relative group w-72 sm:w-80">
                        {/* Outer gold gradient border glow */}
                        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-amber-500/40 via-yellow-300/20 to-amber-600/40 blur-sm group-hover:blur-md transition duration-500" />

                        <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 bg-neutral-900 shadow-2xl">
                            <img
                                src={profileImage}
                                alt="Jayyrhen Labine Micael"
                                className="w-full h-80 sm:h-96 object-cover object-top"
                            />
                            {/* Bottom glassmorphism status overlay */}
                            <div className="absolute bottom-3 inset-x-3 p-3 rounded-xl bg-neutral-950/85 backdrop-blur-md border border-amber-500/20 flex items-center justify-between">
                                <div>
                                    <p className="text-xs font-semibold text-white">Jayyrhen Micael</p>
                                    <p className="text-[11px] text-amber-400 font-mono">APC • BSIT252</p>
                                </div>
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Online
                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}