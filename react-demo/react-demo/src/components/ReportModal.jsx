import { useState } from 'react';

// Promise helper simulating server dispatch (Pending -> Fulfilled / Rejected)
function submitTicketRequest(ticketData, simulateServerError) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!simulateServerError) {
                resolve(ticketData);
            } else {
                reject(new Error('Facility server timeout: Could not log ticket.'));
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
            setError('Please fill in both the issue description and room/floor location.');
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
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div
                className={`border rounded-2xl w-full max-w-md p-6 shadow-xl ${
                    isDark
                        ? 'bg-slate-900 border-slate-800 text-white'
                        : 'bg-white border-slate-200 text-slate-900'
                }`}
            >
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold">Submit Maintenance Report</h2>
                    <button
                        onClick={onClose}
                        disabled={isSubmitting}
                        className="text-slate-400 hover:text-amber-500 text-lg cursor-pointer"
                    >
                        ✕
                    </button>
                </div>

                {error && (
                    <div className="bg-rose-500/15 border border-rose-500/40 text-rose-400 text-xs p-3 rounded-lg mb-4">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                    <div>
                        <label className={`block mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                            Issue Description
                        </label>
                        <input
                            type="text"
                            placeholder="e.g., Split-type AC leaking water"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            disabled={isSubmitting}
                            className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-amber-500 ${
                                isDark
                                    ? 'bg-slate-950 border-slate-700 text-white'
                                    : 'bg-slate-50 border-slate-300 text-slate-900'
                            }`}
                        />
                    </div>

                    <div>
                        <label className={`block mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                            Room / Floor Location
                        </label>
                        <input
                            type="text"
                            placeholder="e.g., Room 405, 4th Floor"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            disabled={isSubmitting}
                            className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-amber-500 ${
                                isDark
                                    ? 'bg-slate-950 border-slate-700 text-white'
                                    : 'bg-slate-50 border-slate-300 text-slate-900'
                            }`}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className={`block mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                                Category
                            </label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                disabled={isSubmitting}
                                className={`w-full border rounded-lg px-3 py-2 ${
                                    isDark
                                        ? 'bg-slate-950 border-slate-700 text-white'
                                        : 'bg-slate-50 border-slate-300 text-slate-900'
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
                            <label className={`block mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                                Priority
                            </label>
                            <select
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                                disabled={isSubmitting}
                                className={`w-full border rounded-lg px-3 py-2 ${
                                    isDark
                                        ? 'bg-slate-950 border-slate-700 text-white'
                                        : 'bg-slate-50 border-slate-300 text-slate-900'
                                }`}
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>
                    </div>

                    {/* Toggle to test Promise Rejected state */}
                    <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer pt-1">
                        <input
                            type="checkbox"
                            checked={simulateError}
                            onChange={(e) => setSimulateError(e.target.checked)}
                            disabled={isSubmitting}
                            className="accent-amber-500"
                        />
                        Simulate Promise rejection (test error handling)
                    </label>

                    <div className="flex justify-end gap-2 pt-3">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className={`px-4 py-2 rounded-lg cursor-pointer ${
                                isDark
                                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                            }`}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-semibold cursor-pointer"
                        >
                            {isSubmitting ? 'Submitting (Pending)...' : 'Submit Ticket'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}