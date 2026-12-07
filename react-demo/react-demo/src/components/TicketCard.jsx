import { useState } from 'react';

export default function TicketCard({
                                       id,
                                       title,
                                       location,
                                       category,
                                       priority,
                                       status,
                                       reportedAt,
                                       onStatusChange,
                                   }) {
    const [upvoted, setUpvoted] = useState(false);
    const [count, setCount] = useState(1);

    const handleUpvote = () => {
        setCount(upvoted ? count - 1 : count + 1);
        setUpvoted(!upvoted);
    };

    const statusStyles = {
        Pending: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
        'In Progress': 'bg-amber-500/15 text-amber-400 border-amber-500/30',
        Resolved: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    };

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between hover:border-slate-700 transition">
            <div>
                <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400 bg-slate-800 px-2.5 py-1 rounded">
            {category}
          </span>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${statusStyles[status]}`}>
            {status}
          </span>
                </div>

                <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
                <p className="text-sm text-slate-400 mb-4">📍 {location}</p>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                    <button
                        onClick={handleUpvote}
                        className={`px-2.5 py-1.5 rounded-lg border font-medium transition cursor-pointer ${
                            upvoted
                                ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                                : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600'
                        }`}
                    >
                        ▲ Affected ({count})
                    </button>
                    <span className="text-slate-500">{priority} Priority</span>
                </div>

                <select
                    value={status}
                    onChange={(e) => onStatusChange(id, e.target.value)}
                    className="bg-slate-800 text-slate-200 border border-slate-700 rounded-lg px-2 py-1.5 cursor-pointer focus:outline-none focus:border-amber-500"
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