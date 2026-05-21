import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Book, BookOpen, Sparkles,
  ArrowRight, ShieldCheck,
  Zap, BrainCircuit, ChevronLeft,
  ChevronRight, MousePointer2
} from 'lucide-react';

export default function MagicEntrancePage() {
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [isMerging, setIsMerging] = useState(true);
  const [isDiving, setIsDiving] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [viewState, setViewState] = useState('EXPLORE');

  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMerging(false);
      setTimeout(() => setShowPrompt(true), 800);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleBookClick = () => {
    if (isMerging) return;
    if (!isBookOpen) {
      setIsBookOpen(true);
    }
  };

const handleDeepDive = (targetPath) => {
  navigate(targetPath);
};


  const shardPositions = useMemo(() => [
    { x: -500, y: -400, rotate: -60 },
    { x: 500, y: -350, rotate: 45 },
    { x: -450, y: 450, rotate: 90 },
    { x: 450, y: 400, rotate: -30 },
    { x: 0, y: -550, rotate: 15 }
  ], []);

  return (
    <div
      className="min-h-[calc(100vh-8rem)] w-full flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background: isDiving ? 'white' : '#050508',
        transform: isDiving ? 'scale(3)' : 'scale(1)',
        opacity: isDiving ? 0 : 1,
        transition: 'all 0.6s ease-in-out',
      }}
    >
      {/* Atmospheric Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] rounded-full animate-pulse pointer-events-none"
        style={{ background: 'rgba(149,84,255,0.05)', filter: 'blur(250px)' }}
      />

      {/* Main Stage */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center">

        {/* Shard intro */}
        <AnimatePresence>
          {isMerging && shardPositions.map((pos, i) => (
            <motion.div
              key={i}
              initial={{ x: pos.x, y: pos.y, rotate: pos.rotate, opacity: 0, scale: 0.5 }}
              animate={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 2, filter: 'blur(20px)' }}
              transition={{ duration: 1.8, ease: 'circOut', delay: i * 0.1 }}
              className="absolute"
              style={{ color: 'var(--accent-purple)' }}
            >
              <Book size={80 + i * 15} style={{ opacity: 0.3 }} />
            </motion.div>
          ))}
        </AnimatePresence>

        <div className="relative w-full flex items-center justify-center" style={{ height: 650 }}>

          {/* ── CLOSED BOOK ── */}
          <AnimatePresence>
            {!isBookOpen && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: isMerging ? 0 : 1.1, opacity: isMerging ? 0 : 1 }}
                exit={{ scale: 1.3, opacity: 0, transition: { duration: 0.4 } }}
                transition={{ type: 'spring', stiffness: 40, damping: 15 }}
                onClick={handleBookClick}
                className="cursor-pointer group"
                style={{
                  width: 450,
                  height: 580,
                  background: 'linear-gradient(135deg, #1C1C22, #0A0A0F)',
                  borderRadius: '0 3rem 3rem 0',
                  border: '2px solid rgba(255,255,255,0.1)',
                  boxShadow: '0 0 120px rgba(149,84,255,0.15)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '3rem',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Spine */}
                <div style={{
                  position: 'absolute', top: 0, left: 0,
                  width: 32, height: '100%',
                  background: 'rgba(0,0,0,0.6)',
                  borderRight: '1px solid rgba(255,255,255,0.05)'
                }} />

                {/* Pulsing icon */}
                <motion.div
                  animate={{
                    rotate: [0, 5, -5, 0],
                    boxShadow: [
                      '0 0 20px rgba(149,84,255,0.2)',
                      '0 0 70px rgba(149,84,255,0.5)',
                      '0 0 20px rgba(149,84,255,0.2)'
                    ]
                  }}
                  transition={{ duration: 6, repeat: Infinity }}
                  style={{
                    width: 160, height: 160, borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--accent-purple), var(--accent-blue))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 48
                  }}
                >
                  <BookOpen size={80} color="#050508" />
                </motion.div>

                <h1 style={{
                  fontSize: 52, fontWeight: 900, color: 'white',
                  letterSpacing: '0.2em', textTransform: 'uppercase',
                  marginBottom: 16, textAlign: 'center'
                }}>StudySync</h1>

                <p style={{
                  fontSize: 12, fontWeight: 900, color: '#6b7280',
                  textTransform: 'uppercase', letterSpacing: '0.6em', marginBottom: 48
                }}>The Fusion Edition</p>

                {showPrompt && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '16px 32px', borderRadius: 999,
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.15)',
                    }}
                  >
                    <MousePointer2 size={22} color="var(--accent-blue)" style={{ animation: 'bounce 1s infinite' }} />
                    <span style={{
                      fontSize: 11, fontWeight: 900, color: 'white',
                      textTransform: 'uppercase', letterSpacing: '0.2em'
                    }}>Click to Unlock</span>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── OPEN BOOK (shown after click) ── */}
          <AnimatePresence>
            {isBookOpen && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0, rotateY: -90 }}
                animate={{ scale: 1.1, opacity: 1, rotateY: 0 }}
                transition={{ type: 'spring', stiffness: 50, damping: 14 }}
                style={{
                  width: 450,
                  height: 580,
                  background: '#0F0F13',
                  borderRadius: '3rem 0 0 3rem',
                  border: '2px solid rgba(255,255,255,0.1)',
                  boxShadow: '0 0 120px rgba(149,84,255,0.2)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '3.5rem',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Spine right */}
                <div style={{
                  position: 'absolute', top: 0, right: 0,
                  width: 32, height: '100%',
                  background: 'rgba(0,0,0,0.6)',
                  borderLeft: '1px solid rgba(255,255,255,0.05)'
                }} />

                <AnimatePresence mode="wait">
                  {viewState === 'EXPLORE' ? (
                    <motion.div
                      key="explore"
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -40 }}
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '100%' }}
                    >
                      <ShieldCheck size={72} color="var(--accent-green)" style={{ marginBottom: 32 }} />
                      <h2 style={{
                        fontSize: 36, fontWeight: 900, color: 'white',
                        textTransform: 'uppercase', letterSpacing: '-0.02em', marginBottom: 16
                      }}>Verified Grid</h2>
                      <p style={{ color: '#9ca3af', fontSize: 16, lineHeight: 1.7, marginBottom: 40 }}>
                        Connect with institutional learners. Deep dive into the synchronized academic mesh.
                      </p>
                      <button
                        onClick={() => handleDeepDive('/explore')}
                        style={{
                          width: '100%', padding: '20px 0',
                          background: 'linear-gradient(90deg, var(--accent-purple), var(--accent-blue))',
                          color: '#050508', fontWeight: 900, borderRadius: 24,
                          fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.15em',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
                          border: 'none', cursor: 'pointer',
                          boxShadow: '0 0 40px rgba(149,84,255,0.4)',
                          transition: 'transform 0.2s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                      >
                        Dive Into Grid <ArrowRight size={20} />
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="channels"
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -40 }}
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '100%' }}
                    >
                      <BrainCircuit size={72} color="var(--accent-purple)" style={{ marginBottom: 32 }} />
                      <h2 style={{
                        fontSize: 36, fontWeight: 900, color: 'white',
                        textTransform: 'uppercase', letterSpacing: '-0.02em', marginBottom: 16
                      }}>Focus Core</h2>
                      <p style={{ color: '#9ca3af', fontSize: 16, lineHeight: 1.7, marginBottom: 40 }}>
                        Engage high-fidelity study channels and automate your productivity tracking.
                      </p>
                      <button
                        onClick={() => handleDeepDive('/focus')}
                        style={{
                          width: '100%', padding: '20px 0',
                          background: 'white', color: '#050508',
                          fontWeight: 900, borderRadius: 24,
                          fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.15em',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
                          border: 'none', cursor: 'pointer',
                          transition: 'transform 0.2s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                      >
                        Access Channels <ArrowRight size={20} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Page Nav */}
                <div style={{
                  position: 'absolute', bottom: 40,
                  display: 'flex', alignItems: 'center', gap: 20
                }}>
                  <button
                    onClick={() => setViewState('EXPLORE')}
                    style={{
                      padding: 10, borderRadius: '50%', border: '1px solid',
                      borderColor: viewState === 'EXPLORE' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.05)',
                      background: viewState === 'EXPLORE' ? 'rgba(255,255,255,0.1)' : 'transparent',
                      color: viewState === 'EXPLORE' ? 'white' : '#374151',
                      cursor: 'pointer'
                    }}
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {['EXPLORE', 'CHANNELS'].map(v => (
                      <div key={v} style={{
                        width: 10, height: 10, borderRadius: '50%',
                        background: viewState === v ? 'var(--accent-purple)' : 'rgba(255,255,255,0.1)',
                        boxShadow: viewState === v ? '0 0 10px var(--accent-purple)' : 'none',
                        transition: 'all 0.3s'
                      }} />
                    ))}
                  </div>
                  <button
                    onClick={() => setViewState('CHANNELS')}
                    style={{
                      padding: 10, borderRadius: '50%', border: '1px solid',
                      borderColor: viewState === 'CHANNELS' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.05)',
                      background: viewState === 'CHANNELS' ? 'rgba(255,255,255,0.1)' : 'transparent',
                      color: viewState === 'CHANNELS' ? 'white' : '#374151',
                      cursor: 'pointer'
                    }}
                  >
                    <ChevronRight size={22} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* Floating Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            style={{
              position: 'absolute', width: 4, height: 4,
              background: 'rgba(255,255,255,0.1)', borderRadius: '50%'
            }}
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800)
            }}
            animate={{ y: [null, Math.random() * -150] }}
            transition={{ duration: Math.random() * 5 + 5, repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </div>

      {!isMerging && (
        <div style={{ position: 'fixed', bottom: 40, textAlign: 'center', width: '100%' }}>
          <p style={{
            fontSize: 10, fontWeight: 900, color: '#374151',
            textTransform: 'uppercase', letterSpacing: '0.5em'
          }}>
            Interaction Node // Manual Access Enabled
          </p>
        </div>
      )}
    </div>
  );
}