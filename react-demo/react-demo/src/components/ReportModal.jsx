import { useState } from 'react';

export default function ReportModal({ isOpen, onClose, onAddTicket }) {
    const [title, setTitle] = useState('');
    const [location, setLocation] = useState('');
    const [category, setCategory] = useState('HVAC / Aircon');
    const [priority, setPriority] = useState('Medium');
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim() || !location.trim()) {
            setError('Please fill in both the issue description and room/floor location.');
            return;
        }

        onAddTicket({
            id: Date.now(),
            title: title.trim(),
            location: location.trim(),
            category,
            priority,
            status: 'Pending',
            reportedAt: 'Just now',
        });

        setTitle('');
        setLocation('');
        setCategory('HVAC / Aircon');
        setPriority('Medium');
        setError('');
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 text-white shadow-xl">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold">Submit Maintenance Report</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white text-lg cursor-pointer">
                        ✕
                    </button>
                </div>

                {error && (
                    <div className="bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs p-3 rounded-lg mb-4">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                    <div>
                        <label className="block text-slate-300 mb-1">Issue Description</label>
                        <input
                            type="text"
                            placeholder="e.g., Split-type AC leaking water"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                    </div>

                    <div>
                        <label className="block text-slate-300 mb-1">Room / Floor Location</label>
                        <input
                            type="text"
                            placeholder="e.g., Room 405, 4th Floor"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-slate-300 mb-1">Category</label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white"
                            >
                                <option value="HVAC / Aircon">HVAC / Aircon</option>
                                <option value="Electrical">Electrical</option>
                                <option value="IT / Lab Equipment">IT / Lab Equipment</option>
                                <option value="Plumbing">Plumbing</option>
                                <option value="Furniture">Furniture</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-slate-300 mb-1">Priority</label>
                            <select
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white"
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold cursor-pointer"
                        >
                            Submit Ticket
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}