export default function MemberCard({
                                       member,
                                       onToggleStatus,
                                       onDelete,
                                       isDark,
                                   }) {
    return (
        <div
            className={`flex flex-col justify-between rounded-2xl border p-5 shadow-sm transition-colors ${
                isDark
                    ? "border-slate-800 bg-slate-900"
                    : "border-slate-200/80 bg-white"
            }`}
        >
            <div className="flex items-start justify-between gap-2 text-left">
                <div>
                    <h3
                        className={`text-base font-bold ${
                            isDark ? "text-white" : "text-slate-900"
                        }`}
                    >
                        {member.name}
                    </h3>
                    <p
                        className={`mt-0.5 text-xs ${
                            isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                    >
                        {member.role} - {member.department}
                    </p>
                </div>

                <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        member.online
                            ? isDark
                                ? "bg-emerald-950 text-emerald-400"
                                : "bg-emerald-100 text-emerald-700"
                            : isDark
                                ? "bg-slate-800 text-slate-400"
                                : "bg-slate-100 text-slate-500"
                    }`}
                >
          {member.online ? "Online" : "Offline"}
        </span>
            </div>

            <div className="mt-5 flex items-center justify-center gap-3">
                <button
                    type="button"
                    onClick={() => onToggleStatus(member.id)}
                    className={`w-24 rounded-lg border px-3 py-1.5 text-xs font-semibold leading-tight transition ${
                        isDark
                            ? "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                >
                    {member.online ? (
                        <>
                            Set
                            <br />
                            Offline
                        </>
                    ) : (
                        <>
                            Set
                            <br />
                            Online
                        </>
                    )}
                </button>

                <button
                    type="button"
                    onClick={() => onDelete(member.id)}
                    className={`w-24 rounded-lg border px-3 py-3 text-xs font-semibold transition ${
                        isDark
                            ? "border-red-900/60 bg-red-950/60 text-red-400 hover:bg-red-900/60"
                            : "border-red-200 bg-red-100/80 text-red-600 hover:bg-red-200/80"
                    }`}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}