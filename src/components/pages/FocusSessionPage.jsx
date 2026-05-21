import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Timer, Zap, Coffee, Play, 
  Pause, RotateCcw, Award, 
  Star, Flame, BrainCircuit,
  Book, BookOpen, Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../components/common/NotificationSystem';
import { addFocusTime } from '../../database/userDb';
import FocusSensor from '../../components/common/FocusSensor';

export default function FocusSessionPage() {
  const { currentUser, userProfile } = useAuth();
  const { showNotification } = useNotifications();
  
  // Timer State
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [milestoneSeconds, setMilestoneSeconds] = useState(0);
  const [isUserPresent, setIsUserPresent] = useState(true);
  
  // Stats for current session
  const [earnedCredits, setEarnedCredits] = useState(0);

  // Configuration
  const REWARD_INTERVAL = 60; // 1 minute for testing
  const CREDITS_PER_INTERVAL = 10;

  // --- AI AUTO-PAUSE LOGIC ---
  useEffect(() => {
    if (!isUserPresent && isActive) {
      setIsActive(false);
      showNotification({
        title: "AI Auto-Pause",
        message: "Absence detected. Study session paused for accuracy.",
        type: "info"
      });
    }
  }, [isUserPresent]);

  // --- TIMER ENGINE ---
  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
        setMilestoneSeconds(m => m + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  // --- AUTO-REWARD LOGIC ---
  useEffect(() => {
    if (milestoneSeconds >= REWARD_INTERVAL) {
      handleAutoReward();
      setMilestoneSeconds(0);
    }
  }, [milestoneSeconds]);

  const handleAutoReward = async () => {
    if (!currentUser) return;
    try {
      await addFocusTime(currentUser.uid, REWARD_INTERVAL / 60, CREDITS_PER_INTERVAL);
      setEarnedCredits(prev => prev + CREDITS_PER_INTERVAL);
      showNotification({
        title: "Fusion Complete!",
        message: `Knowledge fragments merged! +${CREDITS_PER_INTERVAL} SC`,
        type: "success"
      });
    } catch (err) {
      console.error("Reward error:", err);
    }
  };

  const toggleSession = () => {
    setIsActive(!isActive);
    if (!isActive) {
      showNotification({
        title: "Sync Active",
        message: "AI Sensor engaged. Stay in frame to study.",
        type: "info"
      });
    }
  };

  const resetSession = () => {
    if (window.confirm("Reset your knowledge fusion progress?")) {
      setIsActive(false);
      setSeconds(0);
      setMilestoneSeconds(0);
      setEarnedCredits(0);
    }
  };

  const formatTime = (totalSeconds) => {
    const min = Math.floor(totalSeconds / 60);
    const sec = totalSeconds % 60;
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const progress = (milestoneSeconds / REWARD_INTERVAL) * 100;

  // Fusion Animation Positions
  const bookPositions = useMemo(() => {
    return [
       { x: -150, y: -100, rotate: -15 },
       { x: 150, y: -80, rotate: 20 },
       { x: -120, y: 120, rotate: 45 },
       { x: 130, y: 100, rotate: -30 },
       { x: 0, y: -180, rotate: 10 }
    ];
  }, []);

  return (
    <div className="w-full flex flex-col items-center gap-10 pt-6 min-h-[calc(100vh-12rem)] max-w-5xl">
      
      {/* AI HUD Area */}
      <div className="flex items-center justify-between w-full max-w-4xl px-4 border-b border-white/5 pb-8">
        <div className="flex flex-col">
           <h1 className="text-4xl font-black text-white tracking-widest uppercase">Focus Sync</h1>
           <div className="flex items-center gap-2 mt-2">
              <div className={`w-2 h-2 rounded-full animate-pulse ${isActive ? 'bg-[color:var(--accent-green)]' : 'bg-gray-700'}`} />
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                 {isActive ? 'Tracking Live' : 'Scanner Idle'}
              </span>
           </div>
        </div>

        <FocusSensor 
          isActive={isActive} 
          onPresenceChange={setIsUserPresent} 
        />

        <div className="hidden md:flex items-center gap-2 text-right">
           <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-gray-500 uppercase">Total Earned</span>
              <span className="text-xl font-bold text-[color:var(--accent-purple)]">{userProfile?.credits || 0} SC</span>
           </div>
           <Award size={30} className="text-[color:var(--accent-purple)]" />
        </div>
      </div>

      {/* Central Fusion Area */}
      <div className="relative py-20 w-full flex flex-col items-center">
         
         {/* The Fusion Shards (Books flying together) */}
         <AnimatePresence>
            {bookPositions.map((pos, i) => {
               // Calculate how much to move toward center (0,0) based on progress
               const currentX = pos.x * (1 - progress / 100);
               const currentY = pos.y * (1 - progress / 100);
               const currentRotate = pos.rotate * (1 - progress / 100);
               const currentScale = 0.5 + (progress / 200);

               return (
                 <motion.div
                   key={i}
                   initial={{ opacity: 0, scale: 0 }}
                   animate={{ 
                     opacity: 1, 
                     x: currentX, 
                     y: currentY, 
                     rotate: currentRotate,
                     scale: currentScale
                   }}
                   transition={{ type: "spring", stiffness: 50 }}
                   className="absolute z-10 text-[color:var(--accent-blue)]"
                 >
                   {progress > 95 ? <Sparkles size={32} className="text-yellow-400" /> : <Book size={32 + i * 4} className="opacity-40" />}
                 </motion.div>
               );
            })}
         </AnimatePresence>

         {/* Central Core Timer */}
         <div className="relative z-20 flex flex-col items-center">
            <div className="relative p-1 rounded-full bg-gradient-to-tr from-[color:var(--accent-purple)] to-[color:var(--accent-blue)] shadow-[0_0_60px_rgba(196,161,255,0.2)]">
               <div className="w-64 h-64 rounded-full bg-[#0F0F13] flex flex-col items-center justify-center border-4 border-[#0F0F13]">
                  <span className="text-6xl font-black text-white tracking-widest tabular-nums">
                    {formatTime(seconds)}
                  </span>
                  <div className="flex items-center gap-2 mt-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                    <Flame size={12} className="text-orange-500" />
                    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{earnedCredits} Credits Earned</span>
                  </div>
               </div>
            </div>
            
            {/* Milstone Progress */}
            <div className="w-72 mt-8 space-y-2">
               <div className="flex justify-between items-center px-1">
                  <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Fusion Progress</span>
                  <span className="text-[9px] font-black text-[color:var(--accent-green)] uppercase tracking-widest">{Math.round(progress)}%</span>
               </div>
               <div className="h-2 w-full bg-white/5 rounded-full p-[2px] border border-white/5">
                  <motion.div 
                    animate={{ width: `${progress}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-[color:var(--accent-purple)] via-[color:var(--accent-blue)] to-[color:var(--accent-green)] shadow-[0_0_15px_rgba(184,255,204,0.3)]"
                  />
               </div>
            </div>
         </div>
      </div>

      {/* Controls HUD */}
      <div className="flex items-center gap-6 glass-panel px-10 py-6 rounded-full border border-white/10 shadow-2xl relative z-30">
        <button 
          onClick={toggleSession}
          className={`flex items-center gap-3 px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] transition-all hover:scale-105 active:scale-95 ${
            isActive 
            ? 'bg-white/5 text-white border border-white/20' 
            : 'bg-gradient-to-r from-[color:var(--accent-purple)] to-[color:var(--accent-blue)] text-[#050508] shadow-[0_0_40px_rgba(196,161,255,0.4)]'
          }`}
        >
          {isActive ? <><Pause size={20} /> Pause</> : <><Play size={20} /> Join Session</>}
        </button>

        <button 
          onClick={resetSession}
          className="p-5 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white transition-all hover:rotate-180"
          title="Reset Session"
        >
          <RotateCcw size={20} />
        </button>
      </div>

      {/* Footer Insight */}
      <div className="text-center p-8 mb-10">
         <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#1C1C22]/80 border border-white/5 text-xs text-gray-400 font-medium">
            <Coffee size={14} className="text-yellow-600" />
            <span>AI Tip: Take a 5-minute break for every 25 minutes of knowledge fusion.</span>
         </div>
      </div>

    </div>
  );
}

function Statbox({ label, value, color }) {
  return (
    <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 border border-white/5 min-w-[100px]">
       <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">{label}</span>
       <span className={`text-lg font-bold ${color}`}>{value}</span>
    </div>
  );
}
