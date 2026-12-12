import { ArrowRight, FolderGit2, Briefcase } from "lucide-react";

export default function Hero() {
    return (
        <section className="py-20 sm:py-28 px-4 sm:px-6 max-w-5xl mx-auto">
            <p className="text-sm font-semibold tracking-wider uppercase text-indigo-600 dark:text-indigo-400 mb-3">
                2nd Year BSIT • Cloud Services Elective
            </p>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
                Hi, I'm <span className="text-indigo-600 dark:text-indigo-400">Jayyrhen Micael</span>.
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mb-8 leading-relaxed">
                An Information Technology student at Asia Pacific College specializing in cloud services, modern web development, and user-centered application design.
            </p>
            <div className="flex flex-wrap gap-3">
                <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
                >
                    Explore Projects <ArrowRight className="w-4 h-4" />
                </a>
                <a
                    href="https://github.com/JayyrhenMicael"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium transition"
                >
                    <FolderGit2 className="w-4 h-4" /> GitHub
                </a>
                <a
                    href="https://www.linkedin.com/in/jayyrhen-micael-45bbb0377/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium transition"
                >
                    <Briefcase className="w-4 h-4" /> LinkedIn
                </a>
            </div>
        </section>
    );
}