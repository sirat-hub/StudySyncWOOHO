const HeroSection = ({ onAdd }) => {
  return (
    <section className="relative pt-32 pb-20 px-8 overflow-hidden">
      {/* Visual background elements - glowing orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[color:var(--accent-purple)] opacity-20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[color:var(--accent-blue)] opacity-10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 animate-bounce">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[color:var(--accent-purple)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[color:var(--accent-purple)]"></span>
          </span>
          <span className="text-xs font-bold tracking-widest uppercase text-[color:var(--text-muted)]">
            Now Live: StudySync 2.0
          </span>
        </div>

        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-tight">
          Match <span className="bg-gradient-to-r from-[color:var(--accent-purple)] to-[color:var(--accent-blue)] bg-clip-text text-transparent italic">IRL.</span> <br />
          Crush <span className="text-glow text-[color:var(--accent-green)]">Exams.</span>
        </h1>

        <p className="text-xl md:text-2xl text-[color:var(--text-muted)] max-w-2xl mb-10 font-medium leading-relaxed">
          The ultimate platform to find local study partners, track focus levels, and build an economy of academic excellence.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <button
            onClick={onAdd}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[color:var(--accent-purple)] to-[color:var(--accent-blue)] text-black font-black text-lg transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(149,84,255,0.4)] cursor-pointer"
          >
            Find Local Partners
          </button>
          <button className="px-8 py-4 rounded-2xl glass-button text-[color:var(--text-main)] font-black text-lg transition-all hover:bg-white/10 cursor-pointer">
            How it works
          </button>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          <div className="glass-panel p-8 rounded-3xl text-left hover:border-[color:var(--accent-purple)] transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-[color:var(--accent-purple)] flex items-center justify-center text-2xl mb-6 shadow-[0_0_20px_rgba(149,84,255,0.3)]">
              📍
            </div>
            <h3 className="text-xl font-bold mb-3 group-hover:text-[color:var(--accent-purple)] transition-colors">Location Radar</h3>
            <p className="text-[color:var(--text-muted)]">Real-time distance tracking between verified study hubs.</p>
          </div>

          <div className="glass-panel p-8 rounded-3xl text-left hover:border-[color:var(--accent-blue)] transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-[color:var(--accent-blue)] flex items-center justify-center text-2xl mb-6 shadow-[0_0_20px_rgba(0,180,216,0.3)]">
              🧠
            </div>
            <h3 className="text-xl font-bold mb-3 group-hover:text-[color:var(--accent-blue)] transition-colors">AI Neural Match</h3>
            <p className="text-[color:var(--text-muted)]">Proprietary matching algorithm based on your syllabus.</p>
          </div>

          <div className="glass-panel p-8 rounded-3xl text-left hover:border-[color:var(--accent-green)] transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-[color:var(--accent-green)] flex items-center justify-center text-2xl mb-6 shadow-[0_0_20px_rgba(0,179,65,0.3)]">
              ⚖️
            </div>
            <h3 className="text-xl font-bold mb-3 group-hover:text-[color:var(--accent-green)] transition-colors">Study Credits</h3>
            <p className="text-[color:var(--text-muted)]">Earn credits for focus hours and unlock premiums.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
