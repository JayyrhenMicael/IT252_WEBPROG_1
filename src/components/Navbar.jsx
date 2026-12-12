import { useState } from "react";
import { Moon, Sun, Menu, X, Terminal } from "lucide-react";

export default function Navbar({ darkMode, setDarkMode }) {
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { name: "About", href: "#about" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <nav className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                <a href="#" className="flex items-center gap-2 font-bold text-lg text-indigo-600 dark:text-indigo-400">
                    <Terminal className="w-5 h-5" />
                    <span>Jayyrhen.dev</span>
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 transition"
                        >
                            {link.name}
                        </a>
                    ))}
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        aria-label="Toggle theme"
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:ring-2 ring-indigo-500 transition"
                    >
                        {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    </button>
                </div>

                {/* Mobile Controls */}
                <div className="flex items-center gap-2 md:hidden">
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        aria-label="Toggle theme"
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800"
                    >
                        {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    </button>
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                        className="p-2 rounded-lg text-slate-700 dark:text-slate-200"
                    >
                        {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {menuOpen && (
                <div className="md:hidden px-4 pb-4 space-y-2 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="block py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
}