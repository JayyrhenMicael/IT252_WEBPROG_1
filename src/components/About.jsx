import { skillsData } from "../data/portfolioData";

export default function About() {
    return (
        <section id="about" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto border-t border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">About & Tech Stack</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-10 max-w-3xl leading-relaxed">
                I am a second-year Bachelor of Science in Information Technology student at Asia Pacific College taking the Cloud Services elective track. My hands-on work bridges responsive React interfaces, UX prototyping, relational database design, Linux server administration, and cloud platforms.
            </p>

            <div className="grid sm:grid-cols-3 gap-6">
                {skillsData.map(({ category, items }) => (
                    <div
                        key={category}
                        className="p-5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    >
                        <h3 className="font-semibold text-indigo-600 dark:text-indigo-400 mb-3">{category}</h3>
                        <div className="flex flex-wrap gap-2">
                            {items.map((skill) => (
                                <span
                                    key={skill}
                                    className="text-xs font-medium px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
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