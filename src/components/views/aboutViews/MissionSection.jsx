const cards = [
  { 
    icon: "🎯", 
    title: "Mission Matrix", 
    text: "Connect students IRL across South Asia with verified peer hubs, making quality academic support accessible to the next billion.",
    color: "var(--accent-purple)"
  },
  { 
    icon: "🚀", 
    title: "Vibe Vision", 
    text: "Build a neural network where every student can both teach and learn, earning real credits for their academic contributions.",
    color: "var(--accent-blue)"
  },
  { 
    icon: "💡", 
    title: "Neural Approach", 
    text: "Gamification meets education — streak tracking, credit systems, and neural matching make studying feel like levelling up.",
    color: "var(--accent-green)"
  },
];

const MissionSection = () => (
  <section className="py-32 px-8">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-20 flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl font-black text-glow tracking-tighter text-[color:var(--text-main)] mb-4 italic">
          Why StudySync?
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-[color:var(--accent-purple)] to-[color:var(--accent-blue)] rounded-full"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map((c) => (
          <div key={c.title} className="glass-panel p-10 rounded-[40px] group hover:translate-y-[-10px] transition-all duration-300 relative overflow-hidden">
            <div 
              className="absolute top-0 right-0 w-24 h-24 opacity-[0.03] group-hover:opacity-10 blur-2xl transition-opacity pointer-events-none"
              style={{ backgroundColor: c.color }}
            ></div>
            <div className="text-5xl mb-8 group-hover:scale-110 transition-transform duration-300 inline-block">{c.icon}</div>
            <h3 className="text-2xl font-black mb-4 tracking-tight text-[color:var(--text-main)]">{c.title}</h3>
            <p className="text-[color:var(--text-muted)] font-medium leading-relaxed">{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default MissionSection;
