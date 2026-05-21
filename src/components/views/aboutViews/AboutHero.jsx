const AboutHero = () => (
  <section className="relative pt-40 pb-20 px-8 text-center overflow-hidden">
    {/* Visual background elements */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-[color:var(--accent-purple)]/10 to-transparent blur-[120px] pointer-events-none"></div>

    <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center">
      <div className="inline-block px-4 py-1.5 rounded-full border border-[color:var(--accent-purple)]/30 text-[10px] uppercase tracking-[0.3em] font-black text-[color:var(--accent-purple)] mb-6 bg-[color:var(--accent-purple)]/5">
        Behind the Signal
      </div>
      
      <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 bg-gradient-to-r from-[color:var(--text-main)] via-[color:var(--text-main)] to-[color:var(--text-muted)] bg-clip-text text-transparent italic">
        The StudySync Mission
      </h1>
      
      <p className="text-xl md:text-2xl text-[color:var(--text-muted)] max-w-3xl font-medium leading-relaxed">
        We're on a mission to make peer learning <span className="text-[color:var(--text-main)] font-black">addictive</span>, 
        <span className="text-[color:var(--text-main)] font-black"> accountable</span>, and 
        <span className="text-[color:var(--text-main)] font-black"> rewarding</span> for every student on the planet.
      </p>
    </div>
  </section>
);

export default AboutHero;
