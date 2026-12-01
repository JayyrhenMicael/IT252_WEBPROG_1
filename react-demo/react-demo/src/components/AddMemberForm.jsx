import { useState } from "react";

export default function AddMemberForm({ onAddMember, isDark }) {
    const [name, setName] = useState("");
    const [role, setRole] = useState("");
    const [department, setDepartment] = useState("SOCIT");

    function handleSubmit(e) {
        e.preventDefault();
        if (!name.trim() || !role.trim()) return;

        onAddMember({
            id: Date.now(),
            name: name.trim(),
            role: role.trim(),
            department,
            online: true,
        });

        setName("");
        setRole("");
        setDepartment("SOCIT");
    }

    const inputStyle = isDark
        ? "border-slate-700 bg-slate-800 text-white placeholder-slate-400 focus:border-blue-500"
        : "border-slate-200 bg-slate-100 text-slate-800 placeholder-slate-400 focus:border-slate-400";

    return (
        <form
            onSubmit={handleSubmit}
            className={`rounded-2xl border p-6 shadow-sm transition-colors ${
                isDark
                    ? "border-slate-800 bg-slate-900"
                    : "border-slate-200/80 bg-white"
            }`}
        >
            <h2
                className={`mb-4 text-left text-xs font-bold tracking-wider uppercase ${
                    isDark ? "text-slate-300" : "text-slate-800"
                }`}
            >
                ADD NEW MEMBER
            </h2>

            <div className="space-y-3">
                <input
                    type="text"
                    placeholder="Full name (e.g Juan Santos)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition ${inputStyle}`}
                />

                <input
                    type="text"
                    placeholder="Role (e.g. Frontend Developer)"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className={`w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition ${inputStyle}`}
                />

                <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className={`w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition ${inputStyle}`}
                >
                    <option value="SOCIT">SOCIT</option>
                    <option value="SOMA">SOMA</option>
                    <option value="SOE">SOE</option>
                    <option value="SOM">SOM</option>
                </select>
            </div>

            <div className="mt-4 flex justify-center">
                <button
                    type="submit"
                    className={`rounded-lg border px-5 py-2 text-sm font-semibold shadow-2xs transition ${
                        isDark
                            ? "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                >
                    + Add Member
                </button>
            </div>
        </form>
    );
}