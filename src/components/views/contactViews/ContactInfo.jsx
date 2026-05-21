const infos = [
  { icon: "📧", label: "Neural Address", value: "support@studysync.pk", color: "var(--accent-purple)" },
  { icon: "🏫", label: "UOL Orbit", value: "University of Lahore", color: "var(--accent-blue)" },
  { icon: "📍", label: "IRL Location", value: "Lahore, Pakistan", color: "var(--accent-green)" },
  { icon: "⏰", label: "Decryption Time", value: "Within 24 hours", color: "var(--accent-pink)" },
];

const ContactInfo = () => (
  <div className="flex flex-col gap-8">
    <div className="glass-panel p-10 rounded-[48px] relative overflow-hidden">
      <h3 className="text-xl font-black mb-10 tracking-tight text-[color:var(--text-main)] italic">Access Points</h3>
      <div className="flex flex-col gap-8">
        {infos.map((i) => (
          <div key={i.label} className="flex items-center gap-5 group">
            <div 
              className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.02)]"
              style={{ color: i.color }}
            >
              {i.icon}
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[color:var(--text-muted)] mb-0.5">{i.label}</div>
              <div className="text-sm font-bold text-[color:var(--text-main)] group-hover:text-[color:var(--accent-purple)] transition-colors">{i.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="glass-panel p-10 rounded-[48px]">
      <h3 className="text-xl font-black mb-4 tracking-tight text-[color:var(--text-main)] flex items-center gap-2 italic">
        <span className="text-2xl not-italic">🎓</span> Project Logs
      </h3>
      <p className="text-sm font-medium leading-[1.8] text-[color:var(--text-muted)]">
        StudySync is a <span className="text-[color:var(--text-main)] font-black italic">Neural Operations</span> project built at the University of Lahore. 
        Engineered with React + Tailwind v4 + Firebase for Lab 06 restoration.
      </p>
    </div>

    <div className="glass-panel p-10 rounded-[48px]">
      <h3 className="text-xl font-black mb-6 tracking-tight text-[color:var(--text-main)] italic">External Links</h3>
      <div className="flex gap-3 flex-wrap">
        {["GitHub", "LinkedIn", "Portfolio"].map((s) => (
          <button
            key={s}
            className="px-6 py-3 rounded-2xl glass-button text-[10px] font-black uppercase tracking-[0.2em] text-[color:var(--text-main)] hover:bg-white/10 transition-all cursor-pointer"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  </div>
);

export default ContactInfo;
