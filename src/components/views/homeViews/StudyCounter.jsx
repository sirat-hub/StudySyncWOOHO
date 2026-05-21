import React, { useState } from "react";

const StudyCounter = () => {
  const [sessions, setSessions] = useState(0);

  const increment = () => setSessions((prev) => prev + 1);
  const decrement = () => setSessions((prev) => (prev > 0 ? prev - 1 : 0));
  const reset = () => setSessions(0);

  return (
    <section className="py-20 px-8 relative overflow-hidden">
      <div className="max-w-4xl mx-auto glass-panel p-12 rounded-[40px] flex flex-col items-center text-center relative">
        <div className="absolute top-0 right-0 p-8 text-6xl opacity-10 grayscale pointer-events-none">
          🔥
        </div>

        <h2 className="text-4xl font-black mb-4 bg-gradient-to-r from-[color:var(--accent-purple)] to-[color:var(--accent-pink)] bg-clip-text text-transparent italic">
          Focus Session Tracker
        </h2>
        <p className="text-[color:var(--text-muted)] mb-10 max-w-sm">
          Track your daily grind. Each session completed increases your credibility score.
        </p>

        <div className="flex flex-col items-center gap-8">
          <div className="relative">
            <div className="absolute inset-0 bg-[color:var(--accent-purple)] opacity-20 blur-3xl animate-pulse"></div>
            <div className="relative text-9xl font-black tabular-nums text-glow text-[color:var(--text-main)]">
              {sessions}
            </div>
          </div>

          <p className="text-xl font-bold uppercase tracking-widest text-[color:var(--accent-purple)]">
            {sessions === 1 ? "Session Completed" : "Sessions Completed"}
          </p>

          <div className="flex gap-4 flex-wrap justify-center">
            <button
              onClick={decrement}
              className="w-16 h-16 rounded-2xl glass-button text-2xl font-bold transition-all hover:scale-110 active:scale-95"
            >
              -
            </button>
            <button
              onClick={increment}
              className="px-10 py-4 h-16 rounded-2xl bg-[color:var(--accent-purple)] text-black font-black text-xl transition-all hover:scale-110 active:scale-95 shadow-[0_0_20px_rgba(149,84,255,0.4)]"
            >
              Add Session
            </button>
            <button
              onClick={reset}
              className="w-16 h-16 rounded-2xl glass-button text-2xl font-bold transition-all hover:scale-110 active:scale-95 hover:text-red-400"
            >
              ⟲
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudyCounter;
