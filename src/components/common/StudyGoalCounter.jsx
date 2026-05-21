import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, RotateCcw, Target } from 'lucide-react';

export default function StudyGoalCounter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => (prev > 0 ? prev - 1 : 0));
  const reset = () => setCount(0);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 rounded-[2.5rem] glass-panel border border-[color:var(--glass-border)] shadow-xl relative overflow-hidden group"
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[color:var(--accent-green)]/10 blur-[50px] -z-10 rounded-full" />
      
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[color:var(--accent-green)]/10 border border-[color:var(--accent-green)]/20 text-[color:var(--accent-green)]">
            <Target size={20} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight">Daily Goal</h3>
            <p className="text-[10px] font-black text-[color:var(--accent-green)] uppercase tracking-widest">Sessions Tracker</p>
          </div>
        </div>
        <motion.button 
          whileHover={{ rotate: 180 }}
          onClick={reset}
          className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white transition-colors"
          title="Reset Counter"
        >
          <RotateCcw size={18} />
        </motion.button>
      </div>

      <div className="flex items-center justify-center gap-8 py-6">
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={decrement}
          className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
        >
          <Minus size={24} />
        </motion.button>

        <div className="text-center min-w-[80px]">
          <motion.span 
            key={count}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-7xl font-black text-white tracking-tighter block"
          >
            {count}
          </motion.span>
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-2 px-3 py-1 bg-black/40 rounded-full border border-white/5">
            COMPLETED
          </p>
        </div>

        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={increment}
          className="w-14 h-14 rounded-2xl bg-[color:var(--accent-green)] flex items-center justify-center text-[#0F0F13] hover:scale-105 transition-transform shadow-[0_0_30px_rgba(163,230,178,0.3)]"
        >
          <Plus size={24} />
        </motion.button>
      </div>

      <div className="mt-8">
         <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
               initial={{ width: 0 }}
               animate={{ width: `${Math.min((count / 10) * 100, 100)}%` }}
               className="h-full bg-gradient-to-r from-[color:var(--accent-green)] to-[color:var(--accent-blue)] shadow-[0_0_10px_var(--accent-green)]"
            />
         </div>
         <p className="text-[10px] text-gray-500 mt-3 font-bold text-center italic">
            {count >= 10 ? "🎉 Daily Mission Accomplished!" : `${10 - count} more sessions until daily reward.`}
         </p>
      </div>
    </motion.div>
  );
}
