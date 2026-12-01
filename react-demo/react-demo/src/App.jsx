import { useState } from "react";
import Navbar from "./components/Navbar";
import AddMemberForm from "./components/AddMemberForm";
import MemberCard from "./components/MemberCard";
import "./index.css";

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);
  const [members, setMembers] = useState([
    {
      id: 1,
      name: "Juan Santos",
      role: "Frontend Developer",
      department: "SOCIT",
      online: true,
    },
    {
      id: 2,
      name: "Maria Garcia",
      role: "Backend Developer",
      department: "SOCIT",
      online: false,
    },
    {
      id: 3,
      name: "Pedro Martinez",
      role: "UI/UX Designer",
      department: "SOCIT",
      online: true,
    },
  ]);

  const onlineCount = members.filter((m) => m.online).length;

  function handleAddMember(newMember) {
    setMembers((prev) => [...prev, newMember]);
  }

  function handleToggleStatus(id) {
    setMembers((prev) =>
        prev.map((m) => (m.id === id ? { ...m, online: !m.online } : m))
    );
  }

  function handleDeleteMember(id) {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  }

  const filteredMembers = members.filter((member) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
        member.name.toLowerCase().includes(query) ||
        member.role.toLowerCase().includes(query) ||
        member.department.toLowerCase().includes(query);

    const matchesOnline = showOnlineOnly ? member.online : true;

    return matchesSearch && matchesOnline;
  });

  return (
      <div
          className={`min-h-screen transition-colors ${
              isDark ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"
          }`}
      >
        <Navbar
            brandName="IT252"
            onlineCount={onlineCount}
            totalCount={members.length}
            isDark={isDark}
            onToggleDark={() => setIsDark((prev) => !prev)}
        />

        <main className="mx-auto max-w-4xl px-6 py-8">
          <AddMemberForm onAddMember={handleAddMember} isDark={isDark} />

          {/* Search and Filter Bar */}
          <div className="my-6 flex flex-col items-center gap-4 sm:flex-row">
            <input
                type="text"
                placeholder="Search by name, role, or department"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full flex-1 rounded-lg border px-4 py-2.5 text-sm outline-none transition ${
                    isDark
                        ? "border-slate-800 bg-slate-900 text-white placeholder-slate-400 focus:border-slate-600"
                        : "border-slate-200 bg-slate-100/80 text-slate-800 placeholder-slate-400 focus:border-slate-400"
                }`}
            />

            <label
                className={`flex cursor-pointer items-center gap-2 text-xs font-semibold select-none ${
                    isDark ? "text-slate-300" : "text-slate-700"
                }`}
            >
              <input
                  type="checkbox"
                  checked={showOnlineOnly}
                  onChange={(e) => setShowOnlineOnly(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 accent-blue-600"
              />
              Show Online Only
            </label>
          </div>

          {/* Member Cards Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {filteredMembers.map((member) => (
                <MemberCard
                    key={member.id}
                    member={member}
                    onToggleStatus={handleToggleStatus}
                    onDelete={handleDeleteMember}
                    isDark={isDark}
                />
            ))}
          </div>
        </main>
      </div>
  );
}