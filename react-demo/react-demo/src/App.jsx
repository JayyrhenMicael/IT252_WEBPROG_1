import { useState } from 'react';
import Navbar from './components/Navbar';
import TicketCard from './components/TicketCard';
import ReportModal from './components/ReportModal';
import Footer from './components/Footer';

const INITIAL_TICKETS = [
  {
    id: 1,
    title: 'Aircon not cooling properly',
    location: 'Room 402 — Computer Lab',
    category: 'HVAC / Aircon',
    priority: 'High',
    status: 'Pending',
    reportedAt: 'Today, 8:30 AM',
  },
  {
    id: 2,
    title: 'Flickering overhead LED panel',
    location: '3rd Floor Hallway (East Wing)',
    category: 'Electrical',
    priority: 'Medium',
    status: 'In Progress',
    reportedAt: 'Yesterday, 2:15 PM',
  },
  {
    id: 3,
    title: 'Projector HDMI port loose',
    location: 'Room 508 — Lecture Hall',
    category: 'IT / Lab Equipment',
    priority: 'High',
    status: 'Pending',
    reportedAt: 'Dec 6, 10:00 AM',
  },
  {
    id: 4,
    title: 'Leaking sink faucet',
    location: '2nd Floor Restroom',
    category: 'Plumbing',
    priority: 'Low',
    status: 'Resolved',
    reportedAt: 'Dec 5, 4:45 PM',
  },
];

const STATUS_TABS = ['All', 'Pending', 'In Progress', 'Resolved'];

export default function App() {
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [toastMessage, setToastMessage] = useState('');

  const handleAddTicket = (newTicket) => {
    setTickets([newTicket, ...tickets]);
    setToastMessage(`Ticket "${newTicket.title}" logged successfully!`);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const handleStatusChange = (id, newStatus) => {
    setTickets(
        tickets.map((ticket) =>
            ticket.id === id ? { ...ticket, status: newStatus } : ticket
        )
    );
  };

  const filteredTickets = tickets.filter((ticket) => {
    const matchesStatus = activeFilter === 'All' || ticket.status === activeFilter;
    const matchesSearch =
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
      <div
          className={`min-h-screen flex flex-col transition-colors ${
              isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
          }`}
      >
        <Navbar
            onOpenModal={() => setIsModalOpen(true)}
            totalTickets={tickets.filter((t) => t.status !== 'Resolved').length}
            isDark={isDark}
            onToggleDark={() => setIsDark(!isDark)}
        />

        {toastMessage && (
            <div className="bg-emerald-500/15 border-b border-emerald-500/30 text-emerald-500 text-xs font-medium py-2.5 px-4 text-center">
              ✓ {toastMessage}
            </div>
        )}

        <main className="max-w-6xl w-full mx-auto px-4 pt-8 flex-1">
          <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className={`text-3xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Facility Issue Tracker
              </h1>
              <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Report campus maintenance concerns and monitor repair status in real time.
              </p>
            </div>

            <input
                type="text"
                placeholder="Search room, issue, or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`border rounded-lg px-4 py-2 text-sm w-full md:w-72 focus:outline-none focus:border-amber-500 ${
                    isDark
                        ? 'bg-slate-900 border-slate-800 text-white placeholder-slate-500'
                        : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
                }`}
            />
          </header>

          <div className="flex flex-wrap gap-2 mb-6">
            {STATUS_TABS.map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveFilter(tab)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                        activeFilter === tab
                            ? 'bg-amber-500 text-slate-950'
                            : isDark
                                ? 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                                : 'bg-white text-slate-600 border border-slate-300 hover:text-slate-900'
                    }`}
                >
                  {tab}
                </button>
            ))}
          </div>

          {filteredTickets.length > 0 ? (
              <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredTickets.map((ticket) => (
                    <TicketCard
                        key={ticket.id}
                        {...ticket}
                        isDark={isDark}
                        onStatusChange={handleStatusChange}
                    />
                ))}
              </section>
          ) : (
              <div
                  className={`text-center py-16 border border-dashed rounded-xl text-slate-500 ${
                      isDark ? 'border-slate-800' : 'border-slate-300'
                  }`}
              >
                No maintenance tickets match your current filter.
              </div>
          )}
        </main>

        <ReportModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onAddTicket={handleAddTicket}
            isDark={isDark}
        />

        <Footer isDark={isDark} />
      </div>
  );
}