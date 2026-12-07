import { useState } from 'react';

// Promise simulating async ticket submission (Pending -> Fulfilled / Rejected)
function submitTicketRequest(ticketData, simulateServerError) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!simulateServerError) {
                resolve(ticketData);
            } else {
                reject(new Error('APC Facility Server Timeout: Unable to submit report.'));
            }
        }, 1000);
    });
}

export default function ReportModal({ isOpen, onClose, onAddTicket, isDark }) {
    const [title, setTitle] = useState('');
    const [location, setLocation] = useState('');
    const [category, setCategory] = useState('HVAC / Aircon');
    const [priority, setPriority] = useState('Medium');
    const [simulateError, setSimulateError] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim() || !location.trim()) {
            setError('Please enter both the issue description and room/floor location.');
            return;
        }

        setError('');
        setIsSubmitting(true);

        const newTicket = {
            id: Date.now(),
            title: title.trim(),
            location: location.trim(),
            category,
            priority,
            status: 'Pending',
            reportedAt: 'Just now',
        };

        try {
            const savedTicket = await submitTicketRequest(newTicket, simulateError);
            onAddTicket(savedTicket);
            setTitle('');
            setLocation('');
            setCategory('HVAC / Aircon');
            setPriority('Medium');
            onClose();
        } catch (err) {
            setError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
            <div
                className={`border rounded w-full max-w-md overflow-hidden shadow-xl ${
                    isDark
                        ? 'bg-slate-900 border-slate-800 text-white'
                        : 'bg-white border-slate-200 text-slate-800'
                }`}
            >
                {/* APC Navy Modal Header */}
                <div className="bg-[#263973] text-white px-5 py-3.5 flex items-center justify-between">
                    <h2 className="text-sm font-semibold tracking-wide">
                        + Submit Campus Facility Report
                    </h2>
                    <button
                        onClick={onClose}
                        disabled={isSubmitting}
                        className="text-white/80 hover:text-white cursor-pointer"
                    >
                        ✕
                    </button>
                </div>

                <div className="p-5">
                    {error && (
                        <div className="bg-rose-500/15 border border-rose-500/40 text-rose-500 text-xs p-2.5 rounded mb-4">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
                        <div>
                            <label className="block font-medium mb-1">Issue Description</label>
                            <input
                                type="text"
                                placeholder="e.g., Split-type aircon not cooling"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                disabled={isSubmitting}
                                className={`w-full border rounded px-3 py-2 focus:outline-none focus:border-[#263973] ${
                                    isDark
                                        ? 'bg-slate-950 border-slate-700 text-white'
                                        : 'bg-white border-slate-300 text-slate-900'
                                }`}
                            />
                        </div>

                        <div>
                            <label className="block font-medium mb-1">Room / Floor Location</label>
                            <input
                                type="text"
                                placeholder="e.g., Room 405, 4th Floor"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                disabled={isSubmitting}
                                className={`w-full border rounded px-3 py-2 focus:outline-none focus:border-[#263973] ${
                                    isDark
                                        ? 'bg-slate-950 border-slate-700 text-white'
                                        : 'bg-white border-slate-300 text-slate-900'
                                }`}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block font-medium mb-1">Category</label>
                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    disabled={isSubmitting}
                                    className={`w-full border rounded px-3 py-2 ${
                                        isDark
                                            ? 'bg-slate-950 border-slate-700 text-white'
                                            : 'bg-white border-slate-300 text-slate-900'
                                    }`}
                                >
                                    <option value="HVAC / Aircon">HVAC / Aircon</option>
                                    <option value="Electrical">Electrical</option>
                                    <option value="IT / Lab Equipment">IT / Lab Equipment</option>
                                    <option value="Plumbing">Plumbing</option>
                                    <option value="Furniture">Furniture</option>
                                </select>
                            </div>

                            <div>
                                <label className="block font-medium mb-1">Priority</label>
                                <select
                                    value={priority}
                                    onChange={(e) => setPriority(e.target.value)}
                                    disabled={isSubmitting}
                                    className={`w-full border rounded px-3 py-2 ${
                                        isDark
                                            ? 'bg-slate-950 border-slate-700 text-white'
                                            : 'bg-white border-slate-300 text-slate-900'
                                    }`}
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>
                        </div>

                        <label className="flex items-center gap-2 text-slate-500 cursor-pointer pt-1">
                            <input
                                type="checkbox"
                                checked={simulateError}
                                onChange={(e) => setSimulateError(e.target.checked)}
                                disabled={isSubmitting}
                                className="accent-[#263973]"
                            />
                            Simulate Promise Rejection (test try/catch error)
                        </label>

                        <div className="flex justify-end gap-2 pt-3 border-t border-slate-200/20">
                            <button
                                type="button"
                                onClick={onClose}
                                disabled={isSubmitting}
                                className="px-3.5 py-2 rounded bg-[#6c757d] hover:bg-[#5a6268] text-white font-medium cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="px-4 py-2 rounded bg-[#263973] hover:bg-[#1d2c59] disabled:opacity-50 text-white font-medium cursor-pointer"
                            >
                                {isSubmitting ? 'Pending (Await)...' : 'Submit Report'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}