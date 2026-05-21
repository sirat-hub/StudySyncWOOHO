import { useEffect, useRef, useState, useCallback } from 'react';
import { FilesetResolver, HandLandmarker } from "@mediapipe/tasks-vision";

export default function GestureManager({ onGesture, isActive }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const landmarkerRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Motion Tracking
  const motionBuffer = useRef([]);
  const lastGestureTime = useRef(0);

  const setupLandmarker = async () => {
    try {
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.9/wasm"
      );
      const landmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
          delegate: "GPU"
        },
        runningMode: "VIDEO",
        numHands: 1
      });
      landmarkerRef.current = landmarker;
      setLoading(false);
      startCamera();
    } catch (err) {
      console.error("AI Initialization Error:", err);
      setError("AI Module Loading...");
    }
  };

  const startCamera = async () => {
    if (!videoRef.current) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 }
      });
      videoRef.current.srcObject = stream;
      videoRef.current.onloadeddata = () => {
        if (isActive) predictLoop();
      };
    } catch (err) {
      console.error("Camera Error:", err);
      setError("Camera Access Required");
    }
  };

  const predictLoop = async () => {
    if (!landmarkerRef.current || !videoRef.current || !isActive) return;

    try {
      const startTimeMs = performance.now();
      const results = await landmarkerRef.current.detectForVideo(videoRef.current, startTimeMs);
      
      drawHUD(results);
      processGestures(results);

      if (isActive) {
        requestAnimationFrame(predictLoop);
      }
    } catch (err) {
      console.error("Prediction error:", err);
    }
  };

  const drawHUD = (results) => {
    if (!canvasRef.current || !results.landmarks) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (results.landmarks.length > 0) {
      const landmarks = results.landmarks[0];
      
      // Draw Connections (Sci-Fi style)
      ctx.strokeStyle = "#9554ff";
      ctx.lineWidth = 2;
      
      // Simple dots for landmarks
      landmarks.forEach((point) => {
        const x = (1 - point.x) * canvas.width; // Mirroring
        const y = point.y * canvas.height;
        ctx.fillStyle = "#00b4d8";
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  };

  const processGestures = (results) => {
    if (!results.landmarks || results.landmarks.length === 0) {
      motionBuffer.current = [];
      return;
    }

    const now = Date.now();
    if (now - lastGestureTime.current < 1000) return; // Debounce

    const landmarks = results.landmarks[0];
    const thumbTip = landmarks[4];
    const pinkyTip = landmarks[20];
    const wrist = landmarks[0];

    // 1. OPEN HAND DETECTION
    const handSpread = Math.sqrt(
      Math.pow(thumbTip.x - pinkyTip.x, 2) + Math.pow(thumbTip.y - pinkyTip.y, 2)
    );

    if (handSpread > 0.45) {
      onGesture('OPEN');
      lastGestureTime.current = now;
      return;
    }

    // 2. SWIPE DETECTION (Wrist motion tracking)
    motionBuffer.current.push(wrist.x);
    if (motionBuffer.current.length > 10) {
      const firstX = motionBuffer.current[0];
      const lastX = motionBuffer.current[motionBuffer.current.length - 1];
      const diffX = lastX - firstX;

      if (Math.abs(diffX) > 0.25) {
        onGesture(diffX > 0 ? 'SWIPE_LEFT' : 'SWIPE_RIGHT');
        lastGestureTime.current = now;
        motionBuffer.current = [];
      } else {
        motionBuffer.current.shift();
      }
    }
  };

  useEffect(() => {
    setupLandmarker();
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(t => t.stop());
      }
    };
  }, []);

  return (
    <div className="fixed bottom-10 right-10 z-[100] group">
      <div className="relative w-48 h-36 rounded-2xl overflow-hidden border-2 border-[color:var(--accent-purple)]/30 bg-black/40 backdrop-blur-xl shadow-2xl">
        <video ref={videoRef} autoPlay playsInline muted className="absolute inset-0 w-full h-full object-cover scale-x-[-1] opacity-40 grayscale" />
        <canvas ref={canvasRef} width="192" height="144" className="absolute inset-0 w-full h-full" />
        
        {/* Gesture Strength Meter */}
        <div className="absolute right-2 top-1/2 -translate-y-1/2 w-1.5 h-20 bg-white/5 rounded-full overflow-hidden border border-white/5">
           <div 
             style={{ height: `${Math.min(100, (motionBuffer.current.length / 10) * 100)}%` }}
             className="absolute bottom-0 w-full bg-[color:var(--accent-blue)] transition-all"
           />
        </div>

        {(loading || error) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60">
             {!error && <div className="w-6 h-6 border-2 border-t-[color:var(--accent-purple)] rounded-full animate-spin mb-2" />}
             <span className="text-[8px] font-black uppercase tracking-widest text-center px-4 text-white">
                {error || "Readying AI Grid..."}
             </span>
          </div>
        )}

        <div className="absolute top-2 left-2 flex items-center gap-1">
           <div className={`w-1.5 h-1.5 rounded-full ${error ? 'bg-red-500' : loading ? 'bg-orange-500' : 'bg-[color:var(--accent-green)]'} animate-pulse`} />
           <span className="text-[6px] font-black uppercase text-white/60">Reality Sensor</span>
        </div>
      </div>
    </div>
  );
}
