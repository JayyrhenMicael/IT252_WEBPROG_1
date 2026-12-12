import { useState } from "react";
import { Send, CheckCircle2, Mail, FolderGit2, Briefcase } from "lucide-react";

export default function Contact() {
    // Single state object holding all controlled form fields
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent full page refresh
        if (!formData.name.trim() || !formData.email.includes("@") || formData.message.trim().length < 10) {
            setError("Please enter your name, a valid email, and a message (at least 10 characters).");
            return;
        }
        setError("");
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <section id="contact" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-stone-200 dark:border-neutral-900">
            <div className="grid md:grid-cols-2 gap-12">
                <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                        05 // Direct Channel
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Initiate Collaboration</h2>
                    <p className="text-sm text-stone-600 dark:text-neutral-400 mb-8 leading-relaxed">
                        Available for web engineering, UI/UX design systems, and cloud architecture projects. Reach out directly via email or social channels.
                    </p>

                    <div className="space-y-4 text-sm">
                        <a
                            href="mailto:mjayyrhen@gmail.com"
                            className="flex items-center gap-3 text-stone-700 dark:text-neutral-300 hover:text-amber-500 transition"
                        >
                            <Mail className="w-4 h-4 text-amber-500" /> mjayyrhen@gmail.com
                        </a>
                        <a
                            href="https://github.com/JayyrhenMicael"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-3 text-stone-700 dark:text-neutral-300 hover:text-amber-500 transition"
                        >
                            <FolderGit2 className="w-4 h-4 text-amber-500" /> github.com/JayyrhenMicael
                        </a>
                        <a
                            href="https://www.linkedin.com/in/jayyrhen-micael-45bbb0377/"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-3 text-stone-700 dark:text-neutral-300 hover:text-amber-500 transition"
                        >
                            <Briefcase className="w-4 h-4 text-amber-500" /> linkedin.com/in/jayyrhen-micael-45bbb0377
                        </a>
                    </div>
                </div>

                <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0d0d11] border border-stone-200 dark:border-neutral-800/90 shadow-sm">
                    {submitted ? (
                        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-600 dark:text-emerald-400 text-sm">
                            <CheckCircle2 className="w-5 h-5 shrink-0" />
                            <span>Transmission received. Thank you for reaching out!</span>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {error && <p className="text-xs text-rose-500 font-medium">{error}</p>}
                            <div>
                                <label className="block text-xs font-mono uppercase tracking-wider mb-1.5 text-stone-500 dark:text-neutral-400">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-2.5 text-sm rounded-xl bg-stone-50 dark:bg-neutral-900 border border-stone-300 dark:border-neutral-800 focus:outline-none focus:border-amber-500 transition"
                                    placeholder="Your Name"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-mono uppercase tracking-wider mb-1.5 text-stone-500 dark:text-neutral-400">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-4 py-2.5 text-sm rounded-xl bg-stone-50 dark:bg-neutral-900 border border-stone-300 dark:border-neutral-800 focus:outline-none focus:border-amber-500 transition"
                                    placeholder="you@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-mono uppercase tracking-wider mb-1.5 text-stone-500 dark:text-neutral-400">
                                    Message
                                </label>
                                <textarea
                                    rows="4"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-4 py-2.5 text-sm rounded-xl bg-stone-50 dark:bg-neutral-900 border border-stone-300 dark:border-neutral-800 focus:outline-none focus:border-amber-500 transition"
                                    placeholder="Write your message..."
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-neutral-950 text-sm font-semibold shadow-lg shadow-amber-500/20 transition"
                            >
                                Send Message <Send className="w-4 h-4" />
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}