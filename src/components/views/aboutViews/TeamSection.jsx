const team = [
  { name: "Ayesha Zubair", role: "Neural Designer", emoji: "👩‍💻", bio: "Engineered the core obsidian aesthetics and the theme switching frequency." },
  { name: "Sirat Jamil", role: "Logic Architect", emoji: "👩‍🔬", bio: "Crafted the matching algorithms, matrix filtering, and module infrastructure." },
];

const TeamSection = () => (
  <section className="py-24 px-8">
    <div className="max-w-5xl mx-auto flex flex-col items-center">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-black text-glow tracking-tighter text-[color:var(--text-main)] mb-3">Meet the Architects</h2>
        <p className="text-[color:var(--text-muted)] font-bold uppercase tracking-widest text-xs">
          BSCS Pulse — University of Lahore · Web Operations 2026
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full">
        {team.map((m) => (
          <div key={m.name} className="glass-panel p-10 rounded-[48px] flex flex-col items-center text-center group hover:scale-[1.03] transition-all duration-500">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-[color:var(--accent-purple)] opacity-20 blur-2xl group-hover:opacity-40 transition-opacity"></div>
              <div className="relative text-7xl group-hover:translate-y-[-5px] transition-transform duration-500">
                {m.emoji}
              </div>
            </div>
            
            <h3 className="text-2xl font-black text-[color:var(--text-main)] mb-1 tracking-tight">{m.name}</h3>
            <p className="text-[color:var(--accent-purple)] font-black uppercase tracking-[0.2em] text-[10px] mb-4">{m.role}</p>
            <p className="text-[color:var(--text-muted)] font-medium leading-relaxed max-w-xs">{m.bio}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TeamSection;
