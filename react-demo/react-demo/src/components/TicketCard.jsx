import { useState } from 'react';

export default function TicketCard({
                                       id,
                                       title,
                                       location,
                                       category,
                                       priority,
                                       status,
                                       reportedAt,
                                       isDark,
                                       onStatusChange,
                                   }) {
    const [upvoted, setUpvoted] = useState(false);
    const [count, setCount] = useState(1);

    const handleUpvote = () => {
        setCount(upvoted ? count - 1 : count + 1);
        setUpvoted(!upvoted);
    };

    const statusStyles = {
        Pending: 'bg-amber-500/15 text-amber-600 border-amber-500/40',
        'In Progress': 'bg-blue-600/15 text-blue-600 border-blue-600/40',
        Resolved: 'bg-emerald-600/15 text-emerald-600 border-emerald-600/40',
    };

    return (
        <div
            className={`border rounded p-4 flex flex-col justify-between transition ${
                isDark
                    ? 'bg-slate-900 border-slate-800 text-slate-100'
                    : 'bg-white border-slate-200 text-slate-800 shadow-2xs'
            }`}
        >
            <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
          <span
              className={`text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded ${
                  isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
              }`}
          >
            {category}
          </span>
                    <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded border ${statusStyles[status]}`}
                    >
            {status}
          </span>
                </div>

                <h3 className="text-base font-semibold mb-1">{title}</h3>
                <p className={`text-xs mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    📍 {location}
                </p>
            </div>

            <div
                className={`pt-3 border-t flex items-center justify-between gap-2 text-xs ${
                    isDark ? 'border-slate-800' : 'border-slate-100'
                }`}
            >
                <div className="flex items-center gap-2">
                    <button
                        onClick={handleUpvote}
                        className={`px-2.5 py-1 rounded border font-medium transition cursor-pointer ${
                            upvoted
                                ? 'bg-[#e5a93c] border-[#e5a93c] text-white'
                                : isDark
                                    ? 'bg-slate-800 border-slate-700 text-slate-300'
                                    : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100'
                        }`}
                    >
                        ▲ Affected ({count})
                    </button>
                    <span className="text-slate-400 text-[11px]">{priority}</span>
                </div>

                {/* Matches APC portal neutral button style */}
                <select
                    value={status}
                    onChange={(e) => onStatusChange(id, e.target.value)}
                    className="bg-[#6c757d] hover:bg-[#5a6268] text-white rounded px-2.5 py-1 text-xs font-medium cursor-pointer focus:outline-none"
                    aria-label="Update ticket status"
                >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                </select>
            </div>
            <p className="text-[11px] text-slate-400 mt-2.5">Reported: {reportedAt}</p>
        </div>
    );
}