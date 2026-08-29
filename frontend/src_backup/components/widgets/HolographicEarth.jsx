import React from 'react';

const HolographicEarth = () => {
  return (
    <div className="w-full h-full flex items-center justify-center relative group">
      <div className="absolute top-0 right-0 z-10 pointer-events-none text-right">
        <span className="text-[7px] text-[#3b82f6]/60 uppercase tracking-[0.1em] block">Global Connections</span>
        <span className="text-sm font-display font-bold neon-cyan group-hover:scale-110 transition-transform">98.7%</span>
      </div>

      {/* Earth Image with Holographic Glow */}
      <div className="relative w-full aspect-square flex items-center justify-center max-w-[280px] max-h-[280px]">
        <div className="absolute inset-0 rounded-full shadow-[0_0_50px_rgba(0,210,255,0.2),inset_0_0_30px_rgba(0,85,255,0.4)] pointer-events-none z-10"></div>
        <img
          src="/earth.png"
          alt="Holographic Earth"
          className="w-[85%] h-[85%] object-cover rounded-full animate-[spin-slow_40s_linear_infinite] opacity-90 drop-shadow-[0_0_15px_rgba(0,210,255,0.6)] mix-blend-screen cursor-grab active:cursor-grabbing"
          style={{ filter: 'hue-rotate(-10deg) brightness(1.2) contrast(1.1)' }}
          draggable="false"
        />

        {/* Orbiting rings moved INSIDE the aspect-square so they are perfectly circular and never squish */}
        <div className="absolute inset-0 rounded-full border border-[#00d2ff]/40 pointer-events-none shadow-[0_0_10px_rgba(0,210,255,0.2)]" style={{ transform: 'scaleY(0.4) rotate(35deg)', animation: 'spin-slow 20s linear infinite' }}>
          <div className="absolute top-0 left-1/2 w-1.5 h-1.5 bg-white rounded-full -translate-x-1/2 shadow-[0_0_8px_#ffffff]"></div>
        </div>
        <div className="absolute inset-[-5%] rounded-full border border-[#8a2be2]/40 pointer-events-none shadow-[0_0_10px_rgba(138,43,226,0.2)]" style={{ transform: 'scaleX(0.35) rotate(-15deg)', animation: 'spin-reverse 15s linear infinite' }}>
          <div className="absolute bottom-0 right-1/4 w-1.5 h-1.5 bg-[#00d2ff] rounded-full shadow-[0_0_8px_#00d2ff]"></div>
        </div>
      </div>

    </div>
  );
};

export default HolographicEarth;
