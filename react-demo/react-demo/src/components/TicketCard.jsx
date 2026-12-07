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
        Pending: 'bg-rose-500/15 text-rose-500 border-rose-500/30',
        'In Progress': 'bg-amber-500/15 text-amber-500 border-amber-500/30',
        Resolved: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30',
    };

    return (
        <div
            className={`border rounded-xl p-5 flex flex-col justify-between transition ${
                isDark
                    ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
                    : 'bg-white border-slate-200 shadow-xs hover:border-slate-300'
            }`}
        >
            <div>
                <div className="flex items-center justify-between gap-2 mb-3">
          <span
              className={`text-xs font-medium uppercase tracking-wider px-2.5 py-1 rounded ${
                  isDark ? 'text-slate-400 bg-slate-800' : 'text-slate-600 bg-slate-100'
              }`}
          >
            {category}
          </span>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${statusStyles[status]}`}>
            {status}
          </span>
                </div>

                <h3 className={`text-lg font-semibold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {title}
                </h3>
                <p className={`text-sm mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    📍 {location}
                </p>
            </div>

            <div
                className={`pt-4 border-t flex items-center justify-between gap-2 text-xs ${
                    isDark ? 'border-slate-800' : 'border-slate-200'
                }`}
            >
                <div className="flex items-center gap-2">
                    <button
                        onClick={handleUpvote}
                        className={`px-2.5 py-1.5 rounded-lg border font-medium transition cursor-pointer ${
                            upvoted
                                ? 'bg-amber-500/20 border-amber-500 text-amber-500'
                                : isDark
                                    ? 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600'
                                    : 'bg-slate-100 border-slate-300 text-slate-700 hover:border-slate-400'
                        }`}
                    >
                        ▲ Affected ({count})
                    </button>
                    <span className="text-slate-500">{priority} Priority</span>
                </div>

                <select
                    value={status}
                    onChange={(e) => onStatusChange(id, e.target.value)}
                    className={`border rounded-lg px-2 py-1.5 cursor-pointer focus:outline-none focus:border-amber-500 ${
                        isDark
                            ? 'bg-slate-800 text-slate-200 border-slate-700'
                            : 'bg-slate-100 text-slate-800 border-slate-300'
                    }`}
                    aria-label="Update ticket status"
                >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                </select>
            </div>
            <p className="text-[11px] text-slate-500 mt-3">Reported: {reportedAt}</p>
        </div>
    );
}