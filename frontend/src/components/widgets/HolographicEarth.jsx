import React from 'react';

const HolographicEarth = () => {
  return (
    <div className="w-full h-full flex items-center justify-center relative p-2 overflow-hidden select-none bg-transparent">
      
      {/* Top Right Satellites Metric */}
      <div className="absolute top-2 right-3 z-20 text-right font-mono">
        <span className="text-[7px] text-[#3b82f6]/70 uppercase tracking-widest block">SATELLITES</span>
        <span className="text-xl font-bold font-display text-amber-300 drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]">36</span>
      </div>

      {/* Bottom Right Global Connections Metric */}
      <div className="absolute bottom-2 right-3 z-20 text-right font-mono">
        <span className="text-[7px] text-[#3b82f6]/70 uppercase tracking-widest block">GLOBAL CONNECTIONS</span>
        <span className="text-xs font-bold font-display neon-cyan">98.7%</span>
      </div>

      {/* Wireframe Holographic Globe Container */}
      <div className="relative w-full aspect-square max-w-[210px] max-h-[210px] flex items-center justify-center bg-transparent">
        
        {/* Wireframe Earth Globe Image */}
        <img
          src="/earth.png"
          alt="Holographic Globe"
          className="w-[85%] h-[85%] object-cover rounded-full animate-[spin-slow_40s_linear_infinite] opacity-90 mix-blend-screen bg-transparent pointer-events-none"
          style={{ 
            filter: 'hue-rotate(180deg) brightness(1.5) contrast(1.3) drop-shadow(0 0 15px rgba(0, 210, 255, 0.5))',
            WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 100%)',
            maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 100%)'
          }}
          draggable="false"
        />

        {/* Orbiting Satellite Ring 1 */}
        <div 
          className="absolute inset-[-10%] rounded-full border border-[#00d2ff]/30 pointer-events-none" 
          style={{ transform: 'scaleY(0.4) rotate(25deg)', animation: 'spin-slow 25s linear infinite' }}
        >
          <div className="absolute top-0 left-1/2 w-2 h-2 bg-white rounded-full -translate-x-1/2 shadow-[0_0_10px_#ffffff]" />
        </div>

        {/* Orbiting Satellite Ring 2 */}
        <div 
          className="absolute inset-[-15%] rounded-full border border-[#0055ff]/30 pointer-events-none" 
          style={{ transform: 'scaleX(0.4) rotate(-35deg)', animation: 'spin-reverse 20s linear infinite' }}
        >
          <div className="absolute bottom-0 right-1/4 w-2 h-2 bg-[#00d2ff] rounded-full shadow-[0_0_10px_#00d2ff]" />
        </div>
      </div>

    </div>
  );
};

export default HolographicEarth;
