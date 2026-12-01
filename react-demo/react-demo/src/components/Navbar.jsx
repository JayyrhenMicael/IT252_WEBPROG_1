export default function Navbar({
                                   brandName = "IT252",
                                   onlineCount = 0,
                                   totalCount = 0,
                                   isDark = false,
                                   onToggleDark = () => {},
                               }) {
    return (
        <header
            className={`border-b px-6 py-4 transition-colors ${
                isDark
                    ? "border-slate-800 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-900"
            }`}
        >
            <div className="mx-auto flex max-w-5xl items-center justify-between">
                <div className="flex items-center gap-3">
          <span className="text-lg font-extrabold tracking-tight text-slate-400">
            {brandName}
          </span>
                    <h1 className="text-lg font-bold tracking-tight">
                        {brandName} Members
                    </h1>
                </div>

                <div className="flex items-center gap-3">
          <span
              className={`rounded-full px-3.5 py-1 text-sm font-semibold ${
                  isDark
                      ? "bg-emerald-950 text-emerald-400"
                      : "bg-emerald-100 text-emerald-700"
              }`}
          >
            Online: {onlineCount} / {totalCount}
          </span>

                    <button
                        type="button"
                        onClick={onToggleDark}
                        className={`rounded-lg border px-3.5 py-1.5 text-sm font-medium transition ${
                            isDark
                                ? "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
                                : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                        }`}
                    >
                        {isDark ? "Light Mode" : "Dark Mode"}
                    </button>
                </div>
            </div>
        </header>
    );
}