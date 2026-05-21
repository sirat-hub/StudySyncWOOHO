import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, AlertCircle, Camera } from 'lucide-react';

export default function FocusSensor({ isActive, onPresenceChange }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [isSensing, setIsSensing] = useState(false);
  const [error, setError] = useState(null);
  const [presenceScore, setPresenceScore] = useState(100);
  
  // Motion detection state
  const prevFrameRef = useRef(null);
  const absenceCounter = useRef(0);

  useEffect(() => {
    if (isActive && !stream) {
      startCamera();
    } else if (!isActive && stream) {
      stopCamera();
    }
  }, [isActive]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 160, height: 120, frameRate: 10 } 
      });
      setStream(mediaStream);
      if (videoRef.current) videoRef.current.srcObject = mediaStream;
      setIsSensing(true);
      setError(null);
    } catch (err) {
      console.error("Camera access denied:", err);
      setError("Camera Blocked");
      setIsSensing(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      setIsSensing(false);
    }
  };

  // --- SENSOR LOGIC (AI CORE) ---
  useEffect(() => {
    if (!isSensing || !isActive) return;

    const sensorInterval = setInterval(() => {
      detectPresence();
    }, 1000); // Check every second

    return () => clearInterval(sensorInterval);
  }, [isSensing, isActive]);

  const detectPresence = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    // Draw video frame to tiny canvas for analysis
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
    
    if (prevFrameRef.current) {
      const diff = calculateMotion(prevFrameRef.current.data, frame.data);
      
      // LOGIC: If motion is below threshold, user might be away or frozen
      // In a real study sync, we want to know if the frame is just "empty" or "static"
      // We'll use a simplified threshold for "Presence"
      const movementThreshold = 5; // Adjustment based on testing
      
      if (diff < movementThreshold) {
        absenceCounter.current += 1;
      } else {
        absenceCounter.current = 0;
      }

      // If absent for 10 seconds, trigger auto-pause
      const isAbsent = absenceCounter.current >= 10;
      onPresenceChange(!isAbsent);
      setPresenceScore(isAbsent ? 0 : 100);
    }

    prevFrameRef.current = frame;
  };

  const calculateMotion = (data1, data2) => {
    let diff = 0;
    for (let i = 0; i < data1.length; i += 4) {
      // Compare luminance
      const gray1 = (data1[i] + data1[i+1] + data1[i+2]) / 3;
      const gray2 = (data2[i] + data2[i+1] + data2[i+2]) / 3;
      if (Math.abs(gray1 - gray2) > 30) diff++;
    }
    return (diff / (data1.length / 4)) * 100;
  };

  return (
    <div className="relative group">
      {/* Stylized "AI Eye" Container */}
      <div className={`w-28 h-28 rounded-3xl overflow-hidden border-2 transition-all duration-500 relative bg-black/40 ${
        isSensing 
          ? presenceScore > 0 ? 'border-[color:var(--accent-green)]/40 shadow-[0_0_20px_rgba(184,255,204,0.2)]' : 'border-red-500/40 shadow-[0_0_20px_rgba(239,68,68,0.2)]'
          : 'border-white/10'
      }`}>
        
        {/* Real hidden video element */}
        <video 
          ref={videoRef} autoPlay playsInline muted 
          className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale" 
        />
        
        {/* Hidden analysis canvas */}
        <canvas ref={canvasRef} width="40" height="30" className="hidden" />

        {/* HUD Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <AnimatePresence mode="wait">
            {!isSensing ? (
               <motion.div key="off" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  {error ? <AlertCircle className="text-red-500" size={24} /> : <EyeOff className="text-gray-600" size={24} />}
               </motion.div>
            ) : (
               <motion.div 
                 key="on" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                 className="flex flex-col items-center gap-1"
               >
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1] }} 
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`w-2 h-2 rounded-full ${presenceScore > 0 ? 'bg-[color:var(--accent-green)]' : 'bg-red-500'} shadow-lg`}
                  />
                  <span className="text-[10px] font-black text-white uppercase tracking-tighter">AI VISION</span>
               </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Scanline Effect */}
        {isSensing && (
          <motion.div 
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[color:var(--accent-green)] to-transparent z-20 opacit-40"
          />
        )}
      </div>

      {/* Label Tooltip */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#1C1C22] px-3 py-1 rounded-xl border border-white/10 whitespace-nowrap z-[100]">
         <span className="text-[9px] font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Camera size={10} className="text-[color:var(--accent-green)]" /> 
            {error ? error : isSensing ? 'Presence Active' : 'AI Sensor Off'}
         </span>
      </div>
    </div>
  );
}
