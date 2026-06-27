export default function Header() {
  return (
    <header className="border-b border-white/10 bg-[#05070f] px-6 py-6 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-400">
            WSR Command Center
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-5xl">
            The Wall Street Rundown
          </h1>
          <p className="mt-2 text-slate-400">Know First. Know Why.</p>
        </div>

        <nav className="flex flex-wrap gap-3 text-sm text-slate-300">
          <span>Dashboard</span>
          <span>Markets</span>
          <span>News</span>
          <span>Sectors</span>
          <span>Watchlist</span>
          <span>AI Analyst</span>
        </nav>
      </div>
    </header>
  );
}