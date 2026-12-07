export default function Footer({ isDark }) {
    return (
        <footer
            className={`border-t text-xs py-6 mt-12 transition-colors ${
                isDark
                    ? 'border-slate-800 bg-slate-950 text-slate-500'
                    : 'border-slate-200 bg-slate-100 text-slate-600'
            }`}
        >
            <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
                <p>FixIT Campus Facility Maintenance System — USERDES React Rebuild</p>
                <p>Built with React, Vite & Tailwind CSS</p>
            </div>
        </footer>
    );
}