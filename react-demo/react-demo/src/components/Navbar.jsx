import { useState } from 'react';

export default function Navbar({
                                   onOpenModal,
                                   totalTickets,
                                   activeFilter,
                                   onSelectFilter,
                                   isDark,
                                   onToggleDark,
                               }) {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const navItems = [
        { label: 'All Facility Reports', filter: 'All', icon: '☰' },
        { label: 'Pending Issues', filter: 'Pending', icon: '⏳' },
        { label: 'In Progress', filter: 'In Progress', icon: '🔧' },
        { label: 'Resolved Tickets', filter: 'Resolved', icon: '✓' },
    ];

    return (
        <>
            {/* APC Charcoal Left Sidebar */}
            <aside
                className={`${
                    sidebarOpen ? 'w-64' : 'w-0 overflow-hidden'
                } transition-all duration-200 bg-[#333a40] text-slate-200 shrink-0 flex flex-col justify-between select-none`}
            >
                <div>
                    {/* APC Logo Header */}
                    <div className="px-4 py-4 flex items-center gap-3 border-b border-white/10">
                        <div className="w-10 h-10 rounded-full bg-[#263973] border-2 border-[#e5a93c] flex items-center justify-center font-black text-xs text-[#e5a93c] shrink-0">
                            APC
                        </div>
                        <div className="leading-tight">
                            <p className="text-[#e5a93c] font-bold text-xs tracking-wider">
                                ASIA PACIFIC
                            </p>
                            <p className="text-[#e5a93c] font-bold text-xs tracking-wider">
                                COLLEGE
                            </p>
                            <p className="text-[10px] text-slate-400 mt-0.5">FIXIT PORTAL</p>
                        </div>
                    </div>

                    {/* Section 1: Ticket Views */}
                    <div className="pt-4">
                        <p className="px-4 pb-2 text-[11px] font-bold tracking-wider text-[#e5a93c] uppercase">
                            FACILITY MAINTENANCE
                        </p>
                        {navItems.map((item) => {
                            const isActive = activeFilter === item.filter;
                            return (
                                <button
                                    key={item.filter}
                                    onClick={() => onSelectFilter(item.filter)}
                                    className={`w-full text-left px-4 py-2.5 text-xs flex items-center gap-2.5 transition cursor-pointer ${
                                        isActive
                                            ? 'bg-[#e5a93c] text-white font-semibold'
                                            : 'text-slate-300 hover:bg-white/5'
                                    }`}
                                >
                                    <span>{item.icon}</span>
                                    <span>{item.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Section 2: Quick Actions */}
                    <div className="pt-5">
                        <p className="px-4 pb-2 text-[11px] font-bold tracking-wider text-[#e5a93c] uppercase">
                            REPORTING & ACTIONS
                        </p>
                        <button
                            onClick={onOpenModal}
                            className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                        >
                            <span>➕</span>
                            <span>Submit New Report</span>
                        </button>
                        <button
                            onClick={onToggleDark}
                            className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                        >
                            <span>{isDark ? '☀️' : '🌙'}</span>
                            <span>{isDark ? 'Light Portal Theme' : 'Dark Portal Theme'}</span>
                        </button>
                    </div>
                </div>

                <div className="p-4 border-t border-white/10 text-[11px] text-slate-400">
                    Open Tickets: <strong className="text-[#e5a93c]">{totalTickets}</strong>
                </div>
            </aside>

            {/* Top White/Dark Portal Bar rendered inside main shell via callback */}
            <div className="hidden" data-sidebar-open={sidebarOpen} />
            <TopPortalBar
                sidebarOpen={sidebarOpen}
                onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                onOpenModal={onOpenModal}
                isDark={isDark}
                onToggleDark={onToggleDark}
            />
        </>
    );
}

function TopPortalBar({
                          sidebarOpen,
                          onToggleSidebar,
                          onOpenModal,
                          isDark,
                          onToggleDark,
                      }) {
    return (
        <header
            className={`fixed top-0 right-0 left-0 z-30 h-13 border-b px-4 flex items-center justify-between transition-all ${ sidebarOpen ? 'md:pl-68' : 'pl-4' } ${
                isDark
                    ? 'bg-slate-900 border-slate-800 text-slate-200'
                    : 'bg-white border-slate-200 text-slate-600'
            }`}
        >
            <div className="flex items-center gap-3">
                <button
                    onClick={onToggleSidebar}
                    className="p-1.5 rounded hover:bg-slate-500/10 text-lg cursor-pointer"
                    aria-label="Toggle APC Sidebar"
                >
                    ☰
                </button>
                <span className="text-xs font-medium hidden sm:inline">
          RAMS Campus Facility Management
        </span>
            </div>

            <div className="flex items-center gap-3 text-xs">
                <button
                    onClick={onToggleDark}
                    className={`px-2.5 py-1.5 rounded border font-medium cursor-pointer ${
                        isDark
                            ? 'bg-slate-800 border-slate-700 text-[#e5a93c]'
                            : 'bg-slate-100 border-slate-300 text-slate-700'
                    }`}
                >
                    {isDark ? '☀️ Light' : '🌙 Dark'}
                </button>

                <button
                    onClick={onOpenModal}
                    className="bg-[#263973] hover:bg-[#1d2c59] text-white font-medium px-3 py-1.5 rounded cursor-pointer"
                >
                    + Report Issue
                </button>

                <span className="font-medium pl-2 border-l border-slate-300/40">
          Jayyrhen Micael
        </span>
            </div>
        </header>
    );
}