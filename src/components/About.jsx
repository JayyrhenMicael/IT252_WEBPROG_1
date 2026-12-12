import { skillsData } from "../data/portfolioData";
import { ShieldCheck } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-stone-200 dark:border-neutral-900">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                        01 // Profile & Architecture
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">About & Technical Arsenal</h2>
                </div>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-stone-500 dark:text-neutral-400">
                    <ShieldCheck className="w-4 h-4 text-amber-500" />
                    <span>Cloud Services Track • Metro Manila, PH</span>
                </div>
            </div>

            <p className="text-stone-600 dark:text-neutral-300 mb-12 max-w-3xl leading-relaxed text-base">
                I am a second-year Bachelor of Science in Information Technology student at Asia Pacific College specializing in the Cloud Services elective track. My work blends luxury-grade UI/UX engineering with resilient backend databases, Linux server orchestration, and cloud infrastructure.
            </p>

            {/* Dynamically render skill categories using .map() and object destructuring */}
            <div className="grid sm:grid-cols-3 gap-6">
                {skillsData.map(({ category, items }) => (
                    <div
                        key={category}
                        className="p-6 rounded-2xl bg-white dark:bg-[#0d0d11] border border-stone-200 dark:border-neutral-800/90 hover:border-amber-500/40 transition shadow-sm"
                    >
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-4">
                            {category}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {items.map((skill) => (
                                <span
                                    key={skill}
                                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-neutral-900 text-stone-800 dark:text-neutral-200 border border-stone-200/80 dark:border-neutral-800"
                                >
                  {skill}
                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}