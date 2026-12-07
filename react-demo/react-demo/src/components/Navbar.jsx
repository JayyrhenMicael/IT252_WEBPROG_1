import { useState } from 'react';

export default function Navbar({ onOpenModal, totalTickets }) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40">
            <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
          <span className="bg-amber-500 text-slate-950 font-black px-2.5 py-1 rounded-md text-sm tracking-tight">
            FIXIT
          </span>
                    <span className="font-semibold text-lg tracking-tight">
            Campus Maintenance
          </span>
                </div>

                <div className="hidden md:flex items-center gap-6 text-sm text-slate-300">
                    <span>Active Reports: <strong className="text-white">{totalTickets}</strong></span>
                    <button
                        onClick={onOpenModal}
                        className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-4 py-2 rounded-lg transition cursor-pointer"
                    >
                        + Report Issue
                    </button>
                </div>

                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-slate-300 hover:text-white p-2 border border-slate-700 rounded-lg"
                    aria-label="Toggle Menu"
                >
                    {menuOpen ? '✕' : '☰'}
                </button>
            </div>

            {menuOpen && (
                <div className="md:hidden px-4 pb-4 space-y-3 border-t border-slate-800 pt-3">
                    <p className="text-sm text-slate-300">
                        Active Reports: <strong className="text-white">{totalTickets}</strong>
                    </p>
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