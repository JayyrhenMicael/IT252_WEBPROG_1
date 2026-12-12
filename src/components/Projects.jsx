import { useState, useMemo } from "react";
import { projectsData } from "../data/portfolioData";
import { ExternalLink, FolderGit2, Search, X } from "lucide-react";

export default function Projects() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [activeProject, setActiveProject] = useState(null);

    const categories = ["All", "Web & UX", "Systems & Cloud", "Software & IoT"];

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
        <section id="projects" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold">IT & Development Projects</h2>

                <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Filter by title or tech..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>
            </div>

            {/* Category Filter Buttons */}
            <div className="flex flex-wrap gap-2 mb-8">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                            selectedCategory === cat
                                ? "bg-indigo-600 text-white"
                                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Projects Grid */}
            {filteredProjects.length === 0 ? (
                <p className="text-slate-500 text-sm py-8">No projects match your current filter.</p>
            ) : (
                <div className="grid sm:grid-cols-2 gap-6">
                    {filteredProjects.map((project) => (
                        <div
                            key={project.id}
                            className="flex flex-col justify-between p-6 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition"
                        >
                            <div>
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  {project.category}
                </span>
                                <h3 className="text-lg font-bold mt-1 mb-2">{project.title}</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">{project.description}</p>
                                <div className="flex flex-wrap gap-1.5 mb-6">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="text-xs px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300"
                                        >
                      {t}
                    </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
                                <button
                                    onClick={() => setActiveProject(project)}
                                    className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                                >
                                    View Details →
                                </button>
                                <div className="flex items-center gap-3">
                                    <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub Repo">
                                        <FolderGit2 className="w-4 h-4 text-slate-500 hover:text-slate-900 dark:hover:text-white" />
                                    </a>
                                    {project.live !== "#" && (
                                        <a href={project.live} target="_blank" rel="noreferrer" aria-label="Live Demo">
                                            <ExternalLink className="w-4 h-4 text-slate-500 hover:text-slate-900 dark:hover:text-white" />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Details Modal */}
            {activeProject && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 shadow-xl">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  {activeProject.category}
                </span>
                                <h3 className="text-xl font-bold">{activeProject.title}</h3>
                            </div>
                            <button
                                onClick={() => setActiveProject(null)}
                                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                            {activeProject.details}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                            {activeProject.tech.map((t) => (
                                <span key={t} className="text-xs px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">
                  {t}
                </span>
                            ))}
                        </div>
                        <div className="flex justify-end">
                            <a
                                href={activeProject.github}
                                target="_blank"
                                rel="noreferrer"
                                className="px-4 py-2 text-xs font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
                            >
                                View on GitHub
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}