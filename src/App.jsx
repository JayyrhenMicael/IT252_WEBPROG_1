import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import PlayfulTerminal from "./components/PlayfulTerminal";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
    // Lazy state initializer reads saved theme from localStorage once on initial page load
    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem("portfolio-theme");
        return saved ? saved === "dark" : true; // Defaults to obsidian dark mode
    });

    // Synchronizes the 'dark' CSS class on <html> and persists preference to localStorage
    useEffect(() => {
        const root = document.documentElement;
        if (darkMode) {
            root.classList.add("dark");
            localStorage.setItem("portfolio-theme", "dark");
        } else {
            root.classList.remove("dark");
            localStorage.setItem("portfolio-theme", "light");
        }
    }, [darkMode]);

    return (
        <div className="min-h-screen bg-stone-50 text-stone-900 dark:bg-[#070709] dark:text-neutral-100 transition-colors duration-300 selection:bg-amber-400 selection:text-neutral-950">
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
            <main>
                <Hero />
                <About />
                <Projects />
                <Certifications />
                <PlayfulTerminal />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}