const getBadgeClass = (level) => {
  if (level === "Junior") return "bg-gray-500/10 text-gray-400 border-gray-500/20";
  if (level === "Tutor") return "bg-[color:var(--accent-blue)]/10 text-[color:var(--accent-blue)] border-[color:var(--accent-blue)]/20";
  if (level === "Master") return "bg-[color:var(--accent-purple)]/10 text-[color:var(--accent-purple)] border-[color:var(--accent-purple)]/20";
  return "";
};

const PartnerCard = ({ partner, onEdit, onDelete }) => {
  return (
    <div className="glass-panel p-8 rounded-[38px] flex flex-col gap-6 group hover:translate-y-[-8px] transition-all duration-300 relative overflow-hidden">
      {/* Compatibility Badge Gradient */}
      <div 
        className="absolute top-0 right-0 w-32 h-32 opacity-10 blur-3xl pointer-events-none transition-opacity group-hover:opacity-30"
        style={{ backgroundColor: 'var(--accent-purple)' }}
      ></div>

      {/* Header */}
      <div className="flex justify-between items-start relative z-10">
        <div className="flex flex-col gap-1">
          <h3 className="text-2xl font-black tracking-tight text-[color:var(--text-main)] flex items-center gap-2">
            {partner.name}
            {partner.verified && (
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--accent-green)] text-[10px] text-black shadow-[0_0_10px_rgba(0,179,65,0.4)]">
                ✓
              </div>
            )}
          </h3>
          <p className="text-sm font-bold text-[color:var(--text-muted)] flex items-center gap-2">
            <span className="text-[color:var(--accent-purple)]">📍 {partner.location}</span>
            <span className="opacity-30">|</span>
            <span>{partner.subject}</span>
          </p>
        </div>
        <div className={`px-4 py-1.5 rounded-full text-[10px] uppercase tracking-[0.2em] font-black border ${getBadgeClass(partner.level)}`}>
          {partner.level}
        </div>
      </div>

      {/* Bio */}
      <p className="text-sm leading-relaxed text-[color:var(--text-muted)] font-medium line-clamp-2">
        {partner.bio}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {partner.tags.map((tag) => (
          <span
            key={tag}
            className="text-[10px] uppercase tracking-wider px-3 py-1 rounded-lg bg-white/5 text-[color:var(--text-muted)] font-bold border border-white/10"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Core Matrix */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white/[0.03] p-4 rounded-2xl border border-white/5 flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-widest font-black text-[color:var(--text-muted)] mb-1">Compatibility</span>
          <span className="text-2xl font-black text-glow text-[color:var(--accent-purple)]">{partner.compatibility}%</span>
        </div>
        <div className="bg-white/[0.03] p-4 rounded-2xl border border-white/5 flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-widest font-black text-[color:var(--text-muted)] mb-1">Study Streak</span>
          <span className="text-2xl font-black text-glow text-[color:var(--accent-pink)]">{partner.streak}d</span>
        </div>
      </div>

      {/* Secondary Stats */}
      <div className="flex justify-between items-center py-2 px-1">
        <div className="flex items-center gap-1.5 grayscale opacity-60">
          <span className="text-sm">🪙</span>
          <span className="text-xs font-black text-[color:var(--text-main)]">{partner.credits} Credits</span>
        </div>
        <div className="flex items-center gap-1.5 grayscale opacity-60">
          <span className="text-sm">⭐</span>
          <span className="text-xs font-black text-[color:var(--text-main)]">{partner.rating} Rating</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 pt-4 border-t border-white/5">
        <button
          onClick={() => onEdit(partner)}
          className="flex-1 py-4 rounded-2xl glass-button text-[color:var(--text-main)] font-black text-xs uppercase tracking-widest transition-all hover:bg-white/10 cursor-pointer"
        >
          Edit Signal
        </button>
        <button
          onClick={() => onDelete(partner.id)}
          className="px-6 py-4 rounded-2xl bg-red-400/10 text-red-500 font-black text-xs transition-all hover:bg-red-400/20 cursor-pointer"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default PartnerCard;
