import React from 'react';

const AIBrainMap = () => {
  return (
    <div className="w-full h-full flex items-center justify-center relative group">
      {/* Background glow behind the brain */}
      <div className="absolute inset-0 rounded-full bg-[#00d2ff]/5 blur-3xl"></div>
      
      {/* The glowing brain image */}
      <img 
        src="/brain.png" 
        alt="AI Neural Brain" 
        className="w-[95%] h-[95%] object-contain opacity-90 drop-shadow-[0_0_15px_rgba(0,210,255,0.8)] mix-blend-screen animate-[pulse_4s_cubic-bezier(0.4,0,0.6,1)_infinite]"
        style={{ filter: 'brightness(1.2) contrast(1.2) hue-rotate(-10deg)' }}
        draggable="false"
      />

      {/* Subtle scanning line effect over the brain */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-lg mix-blend-overlay opacity-30">
        <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#00d2ff] to-transparent animate-[scan_3s_linear_infinite]"></div>
      </div>
    </div>
  );
};

export default AIBrainMap;
