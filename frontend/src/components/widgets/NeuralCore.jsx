import React from 'react';

const NeuralCore = () => {
  return (
    <div className="relative aspect-square h-full max-h-[350px] mx-auto flex items-center justify-center">
      {/* Outer Glow */}
      <div className="absolute inset-0 rounded-full bg-dax-cyan/10 blur-[40px] animate-pulse"></div>
      
      {/* Rings */}
      <div className="absolute inset-0 rounded-full border border-dax-cyan/30 border-t-dax-cyan shadow-[0_0_15px_rgba(0,255,255,0.4)] animate-[spin_10s_linear_infinite]"></div>
      <div className="absolute inset-4 rounded-full border-2 border-dashed border-dax-cyan/40 animate-[spin_15s_linear_infinite_reverse]"></div>
      <div className="absolute inset-8 rounded-full border-4 border-dax-cyan/20 border-b-dax-cyan/80 animate-[spin_8s_linear_infinite]"></div>
      <div className="absolute inset-12 rounded-full border border-dax-cyan/50 opacity-50 flex items-center justify-center">
        {/* Inner ticks */}
        <div className="w-full h-full rounded-full bg-[repeating-conic-gradient(from_0deg,transparent_0deg,transparent_10deg,rgba(0,255,255,0.5)_10deg,rgba(0,255,255,0.5)_12deg)] animate-[spin_20s_linear_infinite]"></div>
      </div>
      
      {/* Center Core */}
      <div className="absolute w-24 h-24 md:w-32 md:h-32 rounded-full bg-dax-dark border-2 border-dax-cyan shadow-[inset_0_0_20px_rgba(0,255,255,0.8),0_0_20px_rgba(0,255,255,0.8)] flex items-center justify-center z-10">
         <div className="flex flex-col items-center">
            <span className="text-dax-cyan font-bold tracking-widest text-lg md:text-2xl drop-shadow-[0_0_8px_rgba(0,255,255,1)]">DAX</span>
            <span className="text-dax-cyan/70 text-xs tracking-[0.3em]">CORE</span>
         </div>
      </div>
    </div>
  );
};

export default NeuralCore;
