import React from 'react';

const StatsBar = ({ partners }) => {
  const totalCredits = partners.reduce((sum, p) => sum + p.credits, 0);
  const avgRating =
    partners.length > 0
      ? (partners.reduce((s, p) => s + p.rating, 0) / partners.length).toFixed(1)
      : 0;
  const verifiedCount = partners.filter((p) => p.verified).length;

  const stats = [
    { label: "Community", value: partners.length, unit: "Partners", color: "var(--accent-purple)", icon: "👥" },
    { label: "Reliability", value: avgRating, unit: "Avg Stars", color: "var(--accent-blue)", icon: "⭐" },
    { label: "Trust Score", value: `${Math.round((verifiedCount/partners.length)*100 || 0)}%`, unit: "Verified", color: "var(--accent-green)", icon: "✅" },
    { label: "Economy", value: totalCredits.toLocaleString(), unit: "Credits", color: "var(--accent-pink)", icon: "🪙" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((s) => (
        <div 
          key={s.label} 
          className="glass-panel p-8 rounded-[32px] overflow-hidden relative group hover:scale-[1.02] transition-all duration-300"
        >
          {/* Animated background glow on hover */}
          <div 
            className="absolute inset-x-0 bottom-0 h-1 transition-all duration-300 group-hover:h-full opacity-0 group-hover:opacity-[0.03] pointer-events-none"
            style={{ backgroundColor: s.color }}
          ></div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-bold tracking-widest uppercase text-[color:var(--text-muted)]">
                {s.label}
              </span>
              <span className="text-xl opacity-20 group-hover:opacity-100 transition-opacity duration-500">
                {s.icon}
              </span>
            </div>
            
            <div className="flex items-baseline gap-2">
              <span 
                className="text-4xl font-black tracking-tighter text-glow"
                style={{ color: s.color }}
              >
                {s.value}
              </span>
              <span className="text-sm font-bold text-[color:var(--text-muted)]">
                {s.unit}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
