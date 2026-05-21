const stack = [
  { icon: "⚛️", name: "React 18", desc: "Component-based UI" },
  { icon: "🛣️", name: "Router DOM", desc: "SPA Routing" },
  { icon: "🔥", name: "Firebase", desc: "Auth + Firestore" },
  { icon: "🎨", name: "Tailwind v4", desc: "Built with Vite" },
  { icon: "⚡", name: "Vite 8", desc: "Next Generation Build Tool" },
  { icon: "📦", name: "ES6 Modules", desc: "Modern JS" },
];

const TechStack = () => (
  <section className="py-20 px-8">
    <div className="max-w-4xl mx-auto glass-panel p-12 rounded-[48px] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[color:var(--accent-purple)]/5 via-transparent to-transparent opacity-50"></div>
      
      <div className="relative z-10">
        <h2 className="text-3xl font-black mb-12 tracking-tighter text-glow text-[color:var(--text-main)] italic">
          Neural Architecture
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {stack.map((t) => (
            <div key={t.name} className="flex flex-col items-center p-6 rounded-3xl bg-white/[0.02] border border-white/5 transition-all hover:bg-white/[0.05] hover:scale-105 group">
              <div className="text-4xl mb-3 grayscale group-hover:grayscale-0 transition-all duration-300">{t.icon}</div>
              <div className="font-black text-xs uppercase tracking-widest text-[color:var(--text-main)]">{t.name}</div>
              <div className="text-[10px] mt-1 font-bold text-[color:var(--text-muted)] uppercase tracking-wider">{t.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default TechStack;
