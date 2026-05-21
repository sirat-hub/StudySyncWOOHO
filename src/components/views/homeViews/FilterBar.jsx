const FilterBar = ({
  search, setSearch,
  filterSubject, setFilterSubject,
  filterLevel, setFilterLevel,
  filterAvailability, setFilterAvailability,
  filterVerified, setFilterVerified,
  sortBy, setSortBy,
  filteredCount, onAdd,
}) => {
  const handleReset = () => {
    setSearch("");
    setFilterSubject("");
    setFilterLevel("");
    setFilterAvailability("");
    setFilterVerified(false);
    setSortBy("compatibility");
  };

  return (
    <div className="glass-panel p-6 md:p-8 rounded-[32px] flex flex-col gap-8">
      <div className="flex flex-wrap gap-4">
        {/* Search */}
        <div className="flex-grow min-w-[280px] relative">
          <input
            type="text"
            placeholder="Search name, subject, location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-14 pl-12 pr-4 rounded-2xl bg-[color:var(--bg-primary)] border border-[color:var(--glass-border)] text-[color:var(--text-main)] placeholder:text-[color:var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent-purple)] transition-all font-medium"
          />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl grayscale opacity-50">🔍</span>
        </div>

        {/* Filters Grid */}
        <div className="flex flex-wrap gap-3">
          <select
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            className="h-14 px-4 pr-10 rounded-2xl bg-[color:var(--bg-primary)] border border-[color:var(--glass-border)] text-[color:var(--text-main)] font-bold focus:outline-none cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2024%2024%22%20stroke%3D%22%239ca3af%22%3E%3Cpath%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22m19%209-7%207-7-7%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_1rem_center] bg-[length:1.25rem_1.25rem]"
          >
            <option value="">All Subjects</option>
            <option>Mathematics</option>
            <option>Computer Science</option>
            <option>Physics</option>
            <option>Chemistry</option>
            <option>English Literature</option>
          </select>

          <select
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
            className="h-14 px-4 pr-10 rounded-2xl bg-[color:var(--bg-primary)] border border-[color:var(--glass-border)] text-[color:var(--text-main)] font-bold focus:outline-none cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2024%2024%22%20stroke%3D%22%239ca3af%22%3E%3Cpath%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22m19%209-7%207-7-7%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_1rem_center] bg-[length:1.25rem_1.25rem]"
          >
            <option value="">All Levels</option>
            <option>Junior</option>
            <option>Tutor</option>
            <option>Master</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="h-14 px-4 pr-10 rounded-2xl bg-[color:var(--bg-primary)] border border-[color:var(--glass-border)] text-[color:var(--accent-purple)] font-black focus:outline-none cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2024%2024%22%20stroke%3D%22%239ca3af%22%3E%3Cpath%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22m19%209-7%207-7-7%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_1rem_center] bg-[length:1.25rem_1.25rem]"
          >
            <option value="compatibility">Sort: Compatibility</option>
            <option value="rating">Sort: Rating</option>
            <option value="streak">Sort: Streak</option>
            <option value="sessions">Sort: Sessions</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-[color:var(--glass-border)]">
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-3 cursor-pointer group">
            <div className="relative">
              <input
                type="checkbox"
                checked={filterVerified}
                onChange={(e) => setFilterVerified(e.target.checked)}
                className="sr-only"
              />
              <div className={`w-12 h-6 rounded-full transition-colors ${filterVerified ? 'bg-[color:var(--accent-green)]' : 'bg-white/10'}`}></div>
              <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${filterVerified ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </div>
            <span className="text-sm font-bold text-[color:var(--text-main)]">Verified Only</span>
          </label>

          <button
            onClick={handleReset}
            className="text-sm font-bold text-[color:var(--text-muted)] hover:text-[color:var(--text-main)] transition-colors cursor-pointer"
          >
            ⟲ Reset Filters
          </button>
        </div>

        <div className="flex items-center gap-6">
          <p className="text-sm font-medium text-[color:var(--text-muted)]">
            Showing <span className="text-[color:var(--accent-purple)] font-black">{filteredCount}</span> matches
          </p>
          <button
            onClick={onAdd}
            className="px-6 py-3 rounded-xl bg-[color:var(--accent-purple)] text-black font-black text-sm transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(149,84,255,0.3)] cursor-pointer"
          >
            + Create Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
