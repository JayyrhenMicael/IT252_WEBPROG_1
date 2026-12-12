import { useState, useMemo } from "react";
import { projectsData } from "../data/portfolioData";
import { ExternalLink, FolderGit2, Search, X } from "lucide-react";

export default function Projects() {
    // State hooks for category tab, search query, and active modal project
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [activeProject, setActiveProject] = useState(null);

    const categories = ["All", "Web & UX", "Systems & Cloud", "Software & IoT"];

    // useMemo caches filtered results so unrelated re-renders (like opening a modal) don't re-run .filter()
    const filteredProjects = useMemo(() => {
        return projectsData.filter((project) => {
            const matchesCategory = selectedCategory === "All" || project.category === selectedCategory;
            const matchesSearch =
                project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                project.tech.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
            return matchesCategory && matchesSearch;
        });
    }, [selectedCategory, searchQuery]);

    return (
        <section id="projects" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-stone-200 dark:border-neutral-900">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                        02 // Selected Builds
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">IT & Engineering Projects</h2>
                </div>

                {/* Controlled Search Input */}
                <div className="relative w-full sm:w-72">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input
                        type="text"
                        placeholder="Search by project or stack..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-white dark:bg-[#0d0d11] border border-stone-300 dark:border-neutral-800 focus:outline-none focus:border-amber-500 transition"
                    />
                </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 mb-10">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition ${
                            selectedCategory === cat
                                ? "bg-gradient-to-r from-amber-400 to-amber-500 text-neutral-950 shadow-md shadow-amber-500/20"
                                : "bg-stone-100 dark:bg-neutral-900 text-stone-600 dark:text-neutral-400 hover:text-stone-900 dark:hover:text-white border border-stone-200 dark:border-neutral-800"
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Projects Grid */}
            {filteredProjects.length === 0 ? (
                <p className="text-stone-500 text-sm py-8">No projects match your current filter.</p>
            ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProjects.map((project) => (
                        <div
                            key={project.id}
                            className="group flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-[#0d0d11] border border-stone-200 dark:border-neutral-800/90 hover:border-amber-500/50 transition duration-300 shadow-sm"
                        >
                            <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  {project.category}
                </span>
                                <h3 className="text-lg font-bold mt-1.5 mb-2.5 group-hover:text-amber-500 transition">
                                    {project.title}
                                </h3>
                                <p className="text-sm text-stone-600 dark:text-neutral-400 mb-5 leading-relaxed">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-1.5 mb-6">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20"
                                        >
                      {t}
                    </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-stone-200 dark:border-neutral-800/80">
                                <button
                                    onClick={() => setActiveProject(project)}
                                    className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
                                >
                                    Inspect Architecture →
                                </button>
                                <div className="flex items-center gap-3">
                                    <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub Repo">
                                        <FolderGit2 className="w-4 h-4 text-stone-400 hover:text-amber-400 transition" />
                                    </a>
                                    {project.live !== "#" && (
                                        <a href={project.live} target="_blank" rel="noreferrer" aria-label="Live Demo">
                                            <ExternalLink className="w-4 h-4 text-stone-400 hover:text-amber-400 transition" />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Project Details Modal */}
            {activeProject && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-[#0d0d11] rounded-2xl max-w-lg w-full p-6 border border-amber-500/30 shadow-2xl">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                <span className="text-xs font-mono uppercase tracking-wider text-amber-500">
                  {activeProject.category}
                </span>
                                <h3 className="text-xl font-bold mt-1">{activeProject.title}</h3>
                            </div>
                            <button
                                onClick={() => setActiveProject(null)}
                                className="p-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-neutral-800"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <p className="text-sm text-stone-600 dark:text-neutral-300 leading-relaxed mb-5">
                            {activeProject.details}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                            {activeProject.tech.map((t) => (
                                <span
                                    key={t}
                                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-stone-100 dark:bg-neutral-900 border border-stone-200 dark:border-neutral-800"
                                >
                  {t}
                </span>
                            ))}
                        </div>
                        <div className="flex justify-end">
                            <a
                                href={activeProject.github}
                                target="_blank"
                                rel="noreferrer"
                                className="px-5 py-2.5 text-xs font-semibold rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-neutral-950 hover:opacity-90 transition"
                            >
                                Open Repository
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}