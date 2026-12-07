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
  const [isDark, setIsDark] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleAddTicket = (newTicket) => {
    setTickets([newTicket, ...tickets]);
    setToastMessage(`Ticket "${newTicket.title}" logged into APC FixIT.`);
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
          className={`min-h-screen flex ${
              isDark ? 'bg-slate-950 text-slate-100' : 'bg-[#f4f6f9] text-slate-800'
          }`}
      >
        {/* Left APC Sidebar + Fixed Top Portal Bar */}
        <Navbar
            onOpenModal={() => setIsModalOpen(true)}
            totalTickets={tickets.filter((t) => t.status !== 'Resolved').length}
            activeFilter={activeFilter}
            onSelectFilter={setActiveFilter}
            isDark={isDark}
            onToggleDark={() => setIsDark(!isDark)}
        />

        {/* Right Main Content + Navy Footer */}
        <div className="flex-1 flex flex-col pt-13 min-w-0">
          <main className="p-6 flex-1">
            {/* Page Title matching APC "Subject Offering" header */}
            <div className="flex items-center gap-2.5 mb-5">
              <span className="text-xl">☷</span>
              <h1 className="text-2xl font-normal tracking-tight">
                Facility Maintenance Reports
              </h1>
            </div>

            {toastMessage && (
                <div className="bg-emerald-600 text-white text-xs px-4 py-2.5 rounded mb-4">
                  ✓ {toastMessage}
                </div>
            )}

            {/* White Portal Panel matching APC "Master List" card */}
            <div
                className={`border rounded ${
                    isDark
                        ? 'bg-slate-900 border-slate-800'
                        : 'bg-white border-slate-200 shadow-2xs'
                }`}
            >
              {/* Card Subheader */}
              <div
                  className={`px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-2 ${
                      isDark ? 'border-slate-800' : 'border-slate-200'
                  }`}
              >
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="text-xs font-medium text-[#263973] dark:text-[#e5a93c] hover:underline cursor-pointer"
                >
                  + Master List of Facility Issues
                </button>

                <div className="flex flex-wrap gap-1.5">
                  {STATUS_TABS.map((tab) => (
                      <button
                          key={tab}
                          onClick={() => setActiveFilter(tab)}
                          className={`px-3 py-1 rounded text-xs font-medium transition cursor-pointer ${
                              activeFilter === tab
                                  ? 'bg-[#e5a93c] text-white'
                                  : isDark
                                      ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                      >
                        {tab}
                      </button>
                  ))}
                </div>
              </div>

              {/* Filter Input + Cards Body */}
              <div className="p-5">
                <div className="mb-5">
                  <input
                      type="text"
                      placeholder="Filter by room, issue, or category..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className={`border rounded px-3.5 py-2 text-xs w-full max-w-md focus:outline-none focus:border-[#263973] ${
                          isDark
                              ? 'bg-slate-950 border-slate-700 text-white placeholder-slate-500'
                              : 'bg-white border-slate-300 text-slate-800 placeholder-slate-400'
                      }`}
                  />
                </div>

                {filteredTickets.length > 0 ? (
                    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                    <div className="text-center py-12 border border-dashed border-slate-300/60 rounded text-xs text-slate-400">
                      No maintenance tickets match your filter.
                    </div>
                )}
              </div>
            </div>
          </main>

          <Footer />
        </div>

        <ReportModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onAddTicket={handleAddTicket}
            isDark={isDark}
        />
      </div>
  );
}