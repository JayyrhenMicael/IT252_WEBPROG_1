import { useState } from "react";
import { Moon, Sun, Menu, X, Terminal } from "lucide-react";

// Navbar receives darkMode state and its setter function via props destructuring
export default function Navbar({ darkMode, setDarkMode }) {
    // Local state to control mobile dropdown visibility
    const [menuOpen, setMenuOpen] = useState(false);

    // Navigation items mapped dynamically for both desktop and mobile menus
    const navLinks = [
        { name: "About", href: "#about" },
        { name: "Projects", href: "#projects" },
        { name: "Certifications", href: "#certifications" },
        { name: "Terminal", href: "#terminal" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <nav className="sticky top-0 z-40 bg-stone-50/85 dark:bg-[#070709]/85 backdrop-blur-xl border-b border-stone-200/80 dark:border-amber-500/15">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                {/* Luxury Monogram + Brand Title */}
                <a href="#" className="flex items-center gap-2.5 group">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-300 via-amber-500 to-yellow-600 text-neutral-950 font-black text-xs flex items-center justify-center shadow-md shadow-amber-500/20">
            JM
          </span>
                    <span className="font-semibold tracking-wider text-sm uppercase text-stone-900 dark:text-amber-100 group-hover:text-amber-500 transition">
            Jayyrhen<span className="text-amber-500">.dev</span>
          </span>
                </a>

                {/* Desktop Navigation Links */}
                <div className="hidden md:flex items-center gap-7">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-xs uppercase tracking-widest font-medium text-stone-600 hover:text-amber-600 dark:text-neutral-400 dark:hover:text-amber-400 transition"
                        >
                            {link.name}
                        </a>
                    ))}

                    {/* Persistent Dark/Light Mode Toggle Button */}
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        aria-label="Toggle theme"
                        className="p-2 rounded-lg border border-stone-200 dark:border-amber-500/20 bg-white dark:bg-neutral-900 text-stone-700 dark:text-amber-400 hover:border-amber-500/50 transition"
                    >
                        {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    </button>
                </div>

                {/* Mobile Controls (Theme Toggle + Hamburger Button) */}
                <div className="flex items-center gap-2 md:hidden">
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        aria-label="Toggle theme"
                        className="p-2 rounded-lg border border-stone-200 dark:border-amber-500/20 bg-white dark:bg-neutral-900 text-amber-500"
                    >
                        {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    </button>
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                        className="p-2 rounded-lg text-stone-700 dark:text-neutral-200"
                    >
                        {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Conditional Rendering for Mobile Dropdown Drawer */}
            {menuOpen && (
                <div className="md:hidden px-4 pb-5 pt-2 space-y-2 bg-stone-50 dark:bg-[#0a0a0d] border-b border-stone-200 dark:border-amber-500/15">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="block py-2 text-xs uppercase tracking-widest font-medium text-stone-700 dark:text-neutral-300 hover:text-amber-500"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
}