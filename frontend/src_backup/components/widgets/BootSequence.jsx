import React, { useState, useEffect, useRef } from 'react';

const BootSequence = ({ onComplete }) => {
  // 0: Loading, 2: Scanning, 3: Verified, 4: Fade Out
  const [phase, setPhase] = useState(0); 
  
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    let mounted = true;

    const startFastSequence = async () => {
      // 1. Instantly start webcam for visuals
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          streamRef.current = stream;
          if (videoRef.current && mounted) {
            videoRef.current.srcObject = stream;
          }
        }
      } catch (err) {
        console.error("Webcam blocked for visual scan", err);
      }

      // 2. Fast Cinematic Sequence Timeline
      setTimeout(() => { if (mounted) setPhase(2); }, 500);  // Start Laser Scan
      setTimeout(() => { if (mounted) setPhase(3); }, 2000); // Identity Verified
      setTimeout(() => { 
          if (mounted) setPhase(4); 
          setTimeout(() => onComplete(), 500); 
      }, 3000); // Fade out and enter DAX
    };

    startFastSequence();

    return () => {
      mounted = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden transition-opacity duration-500 
      ${phase === 4 ? 'opacity-0' : 'opacity-100'} bg-[#050b14]
    `}>
      
      {/* Background Grid */}
      <div className={`absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg2MHY2MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDAuNWg2ME0wIDE1LjVoNjBNMCAzMC41aDYwTTAgNDUuNWg2ME0wLjUgMHY2ME0xNS41IDB2NjBNMzAuNSAwdjYwTTQ1LjUgMHY2MCIgc3Ryb2tlPSJyZ2JhKDAsIDIxMCwgMjU1LCAwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9zdmc+')] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)] opacity-50`}></div>
      
      {/* Corner Brackets */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-[#00d2ff]/50"></div>
      <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-[#00d2ff]/50"></div>
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-[#00d2ff]/50"></div>
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-[#00d2ff]/50"></div>

      <div className="relative z-10 flex flex-col items-center max-w-md w-full p-8 border backdrop-blur-md rounded-lg transition-colors duration-300 border-[#00d2ff]/20 bg-[#001830]/60 shadow-[0_0_50px_rgba(0,210,255,0.1)]">
        
        {/* Header */}
        <div className="flex w-full justify-between items-center mb-8 border-b pb-4 border-[#00d2ff]/20">
          <div className="flex flex-col">
            <h1 className="text-3xl font-black text-transparent bg-clip-text font-display tracking-[0.2em] bg-gradient-to-r from-[#00d2ff] to-[#3b82f6]">
              DAX
            </h1>
            <span className="text-[8px] uppercase tracking-widest font-mono text-[#00d2ff]/70">Digital Assistant X</span>
          </div>
          <div className="flex flex-col items-end text-right">
            <span className="text-[8px] uppercase tracking-widest font-mono text-[#00d2ff]/50">User ID</span>
            <span className="text-xs font-mono text-[#00d2ff]/80">DX-USER-7784-4A9F</span>
          </div>
        </div>

        {/* Biometric Scanner */}
        <div className="relative w-40 h-40 mb-8 border-2 rounded-lg flex items-center justify-center overflow-hidden transition-colors border-[#00d2ff]/30 bg-[#00d2ff]/5 shadow-[0_0_20px_rgba(0,210,255,0.2)]">
          
          {phase === 0 ? (
             <div className="w-8 h-8 border-2 border-t-[#00d2ff] border-r-transparent border-b-[#00d2ff] border-l-transparent rounded-full animate-spin"></div>
          ) : (
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted
              className={`w-full h-full object-cover transition-opacity duration-1000 
                 ${phase >= 3 ? 'opacity-100 filter-none' : 'opacity-80 sepia hue-rotate-[180deg] saturate-200 contrast-125'}
              `}
            />
          )}
          
          {/* Facial Recognition Overlay Crosshairs */}
          {phase >= 2 && (
              <div className="absolute inset-0 pointer-events-none border border-[#00d2ff]/20">
                 <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-[#00d2ff]"></div>
                 <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-[#00d2ff]"></div>
                 <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-[#00d2ff]"></div>
                 <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-[#00d2ff]"></div>
              </div>
          )}
          
          {/* Scanning Laser Line */}
          {phase === 2 && (
            <div className="absolute top-0 left-0 w-full h-[2px] bg-red-500 shadow-[0_0_10px_rgba(239,68,68,1)] animate-[scan_1.5s_ease-in-out_infinite]" />
          )}
          
          {/* Success Overlay */}
          {phase >= 3 && (
             <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center">
                 <svg className="w-16 h-16 text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,1)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                 </svg>
             </div>
          )}
        </div>

        {/* Status Text Area */}
        <div className="w-full h-24 flex flex-col items-center justify-center space-y-2 font-mono text-center">
          
          {phase === 0 && (
             <p className="text-sm text-[#00d2ff] animate-pulse tracking-widest">INITIALIZING OPTICS...</p>
          )}

          {phase === 2 && (
            <>
              <p className="text-sm text-red-400 animate-pulse tracking-widest">FAST SCAN IN PROGRESS</p>
              <p className="text-[10px] text-red-400/70">AWAITING QUANTUM ID AUTHENTICATION</p>
            </>
          )}

          {phase >= 3 && (
            <>
              <p className="text-sm text-green-400 font-bold tracking-[0.2em] drop-shadow-[0_0_5px_rgba(74,222,128,0.8)]">IDENTITY VERIFIED</p>
              <p className="text-xs text-green-400/80">ACCESS GRANTED: WELCOME SAMARTH</p>
            </>
          )}
        </div>
        
        {/* Progress Bar */}
        <div className="w-full mt-6 h-1 rounded-full overflow-hidden bg-[#00d2ff]/20">
           <div className={`h-full transition-all duration-[3000ms] ease-out 
               ${phase > 0 ? 'w-full bg-[#00d2ff]' : 'w-0'}
           `}></div>
        </div>

      </div>

      <style>{`
        @keyframes scan {
          0% { transform: translateY(0); }
          50% { transform: translateY(160px); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default BootSequence;
