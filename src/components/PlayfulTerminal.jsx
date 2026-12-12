import { useState } from "react";
import { Terminal, Play, RotateCcw } from "lucide-react";

export default function PlayfulTerminal() {
    // Stores command history array so each executed command renders like a real shell
    const [history, setHistory] = useState([
        {
            cmd: "welcome",
            output: "Connected to jayyrhen@cloud-node-01 (Fedora Enterprise). Type 'help' or click a command pill below!",
        },
    ]);
    const [input, setInput] = useState("");

    // Dictionary of interactive commands and playful IT responses
    const commands = {
        help: "Available commands: whoami | cloud | stack | certs | coffee | clear",
        whoami:
            "Jayyrhen Labine Micael — 2nd-Year BSIT Student @ Asia Pacific College | Cloud Services Track | Luxury Tech Enthusiast.",
        cloud:
            "[AWS / Azure Status]: Multi-region nodes healthy. Uptime 99.98%. Ready to deploy scalable web architectures.",
        stack:
            "Frontend: React + Vite + Tailwind CSS | Backend: Python, Java, MySQL | Ops: Fedora Linux, Git/GitHub.",
        certs:
            "6 LinkedIn Learning Credentials verified: Git & GitHub, Databases, Python Recursion, Coding Interview, Excel Stats, Microsoft 365.",
        coffee:
            "☕ Brewing double-shot espresso... [OK] Energy levels restored to 100% for midterm defense!",
    };

    // Executes a command either from form submit or quick-action pill click
    const runCommand = (rawCmd) => {
        const clean = rawCmd.trim().toLowerCase();
        if (!clean) return;

        if (clean === "clear") {
            setHistory([]);
            setInput("");
            return;
        }

        const response =
            commands[clean] ||
            `Command not found: '${clean}'. Try typing 'help' to see available commands.`;

        setHistory((prev) => [...prev, { cmd: rawCmd, output: response }]);
        setInput("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        runCommand(input);
    };

    return (
        <section
            id="terminal"
            className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-stone-200 dark:border-neutral-900"
        >
            <div className="mb-8">
                <p className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                    04 // Interactive Sandbox
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Cloud Console Playground</h2>
                <p className="text-sm text-stone-600 dark:text-neutral-400 mt-2">
                    Test interactive React state handling—run a shell command below to inspect my profile, cloud status, or brew virtual coffee.
                </p>
            </div>

            {/* macOS / Luxury Obsidian Terminal Window */}
            <div className="rounded-2xl overflow-hidden border border-amber-500/30 bg-[#09090c] text-neutral-200 shadow-2xl">
                {/* Window Top Title Bar */}
                <div className="px-4 py-3 bg-neutral-900/90 border-b border-neutral-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                        <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                        <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                        <span className="ml-2 text-xs font-mono text-neutral-400 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-amber-400" /> jayyrhen@apc-cloud:~
            </span>
                    </div>
                    <button
                        onClick={() => setHistory([])}
                        className="text-[11px] font-mono text-neutral-400 hover:text-amber-400 flex items-center gap-1 transition"
                    >
                        <RotateCcw className="w-3 h-3" /> Reset
                    </button>
                </div>

                {/* Quick-Click Command Chips */}
                <div className="px-4 py-2.5 bg-neutral-950/60 border-b border-neutral-800/80 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono text-neutral-500">Quick run:</span>
                    {["whoami", "cloud", "certs", "coffee", "clear"].map((cmd) => (
                        <button
                            key={cmd}
                            type="button"
                            onClick={() => runCommand(cmd)}
                            className="text-xs font-mono px-2.5 py-1 rounded-md bg-neutral-900 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 transition flex items-center gap-1"
                        >
                            <Play className="w-2.5 h-2.5" /> {cmd}
                        </button>
                    ))}
                </div>

                {/* Terminal Output Feed */}
                <div className="p-5 font-mono text-xs sm:text-sm space-y-3 max-h-64 overflow-y-auto">
                    {history.map((entry, idx) => (
                        <div key={idx} className="space-y-1">
                            <div className="flex items-center gap-2 text-amber-400">
                                <span>$</span>
                                <span>{entry.cmd}</span>
                            </div>
                            <p className="text-neutral-300 pl-4 leading-relaxed">{entry.output}</p>
                        </div>
                    ))}
                </div>

                {/* Interactive Command Input Form */}
                <form onSubmit={handleSubmit} className="px-5 py-3.5 bg-neutral-950 border-t border-neutral-800 flex items-center gap-2 font-mono text-sm">
                    <span className="text-amber-400 font-bold">$</span>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type 'help' and press Enter..."
                        className="w-full bg-transparent text-white placeholder-neutral-600 focus:outline-none text-xs sm:text-sm"
                    />
                </form>
            </div>
        </section>
    );
}