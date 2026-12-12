import { useState } from "react";
import { certificationsData } from "../data/portfolioData";
import { Award, Calendar, Clock, Maximize2, X, CheckCircle2 } from "lucide-react";

export default function Certifications() {
    // Stores the selected certificate object when a user clicks to inspect the full-resolution image
    const [selectedCert, setSelectedCert] = useState(null);

    return (
        <section
            id="certifications"
            className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-stone-200 dark:border-neutral-900"
        >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
                <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                        03 // Verified Credentials
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Certifications & Licenses</h2>
                </div>
                <span className="text-xs font-mono text-stone-500 dark:text-neutral-400">
          {certificationsData.length} Verified LinkedIn Learning Credentials
        </span>
            </div>

            {/* Certificate Cards Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {certificationsData.map((cert) => (
                    <div
                        key={cert.id}
                        onClick={() => setSelectedCert(cert)}
                        className="cursor-pointer group rounded-2xl overflow-hidden bg-white dark:bg-[#0d0d11] border border-stone-200 dark:border-neutral-800/90 hover:border-amber-500/60 transition duration-300 shadow-sm flex flex-col"
                    >
                        {/* Certificate Preview Thumbnail */}
                        <div className="relative h-44 bg-stone-100 dark:bg-neutral-900 overflow-hidden">
                            <img
                                src={cert.image}
                                alt={cert.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition flex items-end justify-between p-3">
                <span className="text-[11px] font-medium text-white flex items-center gap-1">
                  <Maximize2 className="w-3.5 h-3.5 text-amber-400" /> Inspect Certificate
                </span>
                            </div>
                        </div>

                        {/* Certificate Metadata */}
                        <div className="p-5 flex-1 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between text-[11px] font-mono text-amber-600 dark:text-amber-400 mb-1.5">
                  <span className="flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" /> {cert.issuer}
                  </span>
                                    <span className="flex items-center gap-1 text-stone-500 dark:text-neutral-400">
                    <Clock className="w-3 h-3" /> {cert.duration}
                  </span>
                                </div>
                                <h3 className="font-bold text-base mb-3 group-hover:text-amber-500 transition">
                                    {cert.title}
                                </h3>
                            </div>

                            <div className="pt-3 border-t border-stone-200 dark:border-neutral-800/80 flex items-center justify-between text-[11px] text-stone-500 dark:text-neutral-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {cert.date}
                </span>
                                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                  <CheckCircle2 className="w-3 h-3" /> Verified
                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Full-Resolution Certificate Lightbox Modal */}
            {selectedCert && (
                <div
                    onClick={() => setSelectedCert(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white dark:bg-[#0d0d11] rounded-2xl max-w-3xl w-full overflow-hidden border border-amber-500/40 shadow-2xl"
                    >
                        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 dark:border-neutral-800">
                            <div>
                                <h3 className="font-bold text-lg">{selectedCert.title}</h3>
                                <p className="text-xs font-mono text-stone-500 dark:text-neutral-400 truncate max-w-md sm:max-w-xl">
                                    ID: {selectedCert.credentialId}
                                </p>
                            </div>
                            <button
                                onClick={() => setSelectedCert(null)}
                                className="p-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-neutral-800"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="bg-stone-100 dark:bg-neutral-950 p-4 flex justify-center">
                            <img
                                src={selectedCert.image}
                                alt={selectedCert.title}
                                className="max-h-[65vh] w-auto rounded-lg shadow-lg"
                            />
                        </div>

                        <div className="px-6 py-3 bg-stone-50 dark:bg-neutral-900/60 flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex flex-wrap gap-1.5">
                                {selectedCert.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-2.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 font-mono"
                                    >
                    {skill}
                  </span>
                                ))}
                            </div>
                            <span className="text-stone-500 dark:text-neutral-400">Issued {selectedCert.date}</span>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}