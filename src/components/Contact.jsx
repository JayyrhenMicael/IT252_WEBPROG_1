import { useState } from "react";
import { Send, CheckCircle2, Mail, FolderGit2, Briefcase } from "lucide-react";

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name.trim() || !formData.email.includes("@") || formData.message.trim().length < 10) {
            setError("Please enter your name, a valid email, and a message (at least 10 characters).");
            return;
        }
        setError("");
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <section id="contact" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto border-t border-slate-200 dark:border-slate-800">
            <div className="grid md:grid-cols-2 gap-10">
                <div>
                    <h2 className="text-2xl sm:text-3xl font-bold mb-3">Get In Touch</h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                        Interested in collaborating on web development, UI/UX, or cloud infrastructure projects? Feel free to send a message or connect directly.
                    </p>
                    <div className="space-y-3 text-sm">
                        <a
                            href="mailto:mjayyrhen@gmail.com"
                            className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400"
                        >
                            <Mail className="w-4 h-4 text-indigo-500" /> mjayyrhen@gmail.com
                        </a>
                        <a
                            href="https://github.com/JayyrhenMicael"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400"
                        >
                            <FolderGit2 className="w-4 h-4 text-indigo-500" /> github.com/JayyrhenMicael
                        </a>
                        <a
                            href="https://www.linkedin.com/in/jayyrhen-micael-45bbb0377/"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400"
                        >
                            <Briefcase className="w-4 h-4 text-indigo-500" /> linkedin.com/in/jayyrhen-micael-45bbb0377
                        </a>
                    </div>
                </div>

                <div>
                    {submitted ? (
                        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 flex items-center gap-3 text-emerald-700 dark:text-emerald-300 text-sm">
                            <CheckCircle2 className="w-5 h-5 shrink-0" />
                            <span>Thanks for reaching out! Your message has been sent.</span>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {error && <p className="text-xs text-rose-500 font-medium">{error}</p>}
                            <div>
                                <label className="block text-xs font-medium mb-1">Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    placeholder="Your Name"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium mb-1">Email</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    placeholder="you@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium mb-1">Message</label>
                                <textarea
                                    rows="4"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    placeholder="Write your message..."
                                />
                            </div>
                            <button
                                type="submit"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition"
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