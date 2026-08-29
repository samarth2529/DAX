import React, { useEffect, useState } from 'react';

const MemoryStream = () => {
  const [blocks, setBlocks] = useState(Array(48).fill(false));

  useEffect(() => {
    const interval = setInterval(() => {
      setBlocks(prev => prev.map(() => Math.random() > 0.7));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-full gap-2">
      <div className="flex justify-between items-center pb-1 border-b border-[#0055ff]/30 text-[8px] font-mono">
        <span className="text-[#0055ff] tracking-widest">MEM.CORE ALLOCATION</span>
        <span className="text-white font-bold">12.4 TB/s</span>
      </div>
      
      <div className="flex-1 grid grid-cols-12 grid-rows-4 gap-0.5">
        {blocks.map((isActive, i) => (
          <div 
            key={i} 
            className={`transition-colors duration-300 rounded-sm ${isActive ? 'bg-[#00d2ff] shadow-[0_0_5px_#00d2ff]' : 'bg-[#0055ff]/10 border border-[#0055ff]/20'}`}
          />
        ))}
      </div>

      <div className="mt-auto pt-1 border-t border-[#0055ff]/30 text-[6px] font-mono flex justify-between text-[#0055ff]">
        <span>SECTORS OPTIMIZED</span>
        <span className="text-[#00d2ff]">ALL CLEAR</span>
      </div>
    </div>
  );
};

export default MemoryStream;
