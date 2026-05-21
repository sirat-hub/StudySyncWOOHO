const ContactHero = () => (
  <section className="relative pt-40 pb-20 px-8 text-center overflow-hidden">
    {/* Visual background elements */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-[color:var(--accent-blue)]/10 to-transparent blur-[120px] pointer-events-none"></div>

    <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center">
      <div className="inline-block px-4 py-1.5 rounded-full border border-[color:var(--accent-blue)]/30 text-[10px] uppercase tracking-[0.3em] font-black text-[color:var(--accent-blue)] mb-6 bg-[color:var(--accent-blue)]/5">
        Establish Contact
      </div>
      
      <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 bg-gradient-to-r from-[color:var(--text-main)] via-[color:var(--text-main)] to-[color:var(--accent-blue)] bg-clip-text text-transparent italic">
        Sync With Us
      </h1>
      
      <p className="text-xl md:text-2xl text-[color:var(--text-muted)] max-w-xl font-medium leading-relaxed">
        Have questions, feedback, or want to partner with us? Our frequency is always <span className="text-[color:var(--text-main)] font-black">active</span>.
      </p>
    </div>
  </section>
);

export default ContactHero;
