import { useState } from 'react';

export default function Navbar({ onOpenModal, totalTickets, isDark, onToggleDark }) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav
            className={`border-b sticky top-0 z-40 transition-colors ${
                isDark
                    ? 'bg-slate-900 text-white border-slate-800'
                    : 'bg-white text-slate-900 border-slate-200'
            }`}
        >
            <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
          <span className="bg-amber-500 text-slate-950 font-black px-2.5 py-1 rounded-md text-sm tracking-tight">
            FIXIT
          </span>
                    <span className="font-semibold text-lg tracking-tight">
            Campus Maintenance
          </span>
                </div>

                <div className="hidden md:flex items-center gap-4 text-sm">
          <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>
            Active Reports:{' '}
              <strong className={isDark ? 'text-white' : 'text-slate-900'}>
              {totalTickets}
            </strong>
          </span>

                    <button
                        onClick={onToggleDark}
                        className={`px-3 py-2 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                            isDark
                                ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700'
                                : 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200'
                        }`}
                    >
                        {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
                    </button>

                    <button
                        onClick={onOpenModal}
                        className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-4 py-2 rounded-lg transition cursor-pointer"
                    >
                        + Report Issue
                    </button>
                </div>

                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className={`md:hidden p-2 border rounded-lg ${
                        isDark
                            ? 'text-slate-300 hover:text-white border-slate-700'
                            : 'text-slate-700 hover:text-slate-950 border-slate-300'
                    }`}
                    aria-label="Toggle Menu"
                >
                    {menuOpen ? '✕' : '☰'}
                </button>
            </div>

            {menuOpen && (
                <div
                    className={`md:hidden px-4 pb-4 space-y-3 border-t pt-3 ${ isDark ? 'border-slate-800' : 'border-slate-200' }`} > <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    Active Reports:{' '}
                    <strong className={isDark ? 'text-white' : 'text-slate-900'}>
                        {totalTickets}
                    </strong>
                </p>
                    <button
                        onClick={onToggleDark}
                        className={`w-full py-2 rounded-lg border text-xs font-semibold ${
                            isDark
                                ? 'bg-slate-800 border-slate-700 text-amber-400'
                                : 'bg-slate-100 border-slate-300 text-slate-800'
                        }`}
                    >
                        {isDark ? '☀️ Switch to Light Mode' : '🌙 Switch to Dark Mode'}
                    </button>
                    <button
                        onClick={() => {
                            setMenuOpen(false);
                            onOpenModal();
                        }}
                        className="w-full bg-amber-500 text-slate-950 font-semibold py-2 rounded-lg"
                    >
                        + Report Issue
                    </button>
                </div>
            )}
        </nav>
    );
}