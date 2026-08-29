import React, { useEffect, useState } from 'react';

const QuantumEncryption = () => {
  const [keys, setKeys] = useState([]);

  useEffect(() => {
    const generateHex = () => Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0').toUpperCase();
    
    const interval = setInterval(() => {
      setKeys(prev => {
        const newKeys = [generateHex() + '-' + generateHex(), ...prev].slice(0, 5);
        return newKeys;
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-full gap-2 text-[8px] font-mono">
      <div className="flex justify-between items-center pb-1 border-b border-[#0055ff]/30">
        <span className="text-[#0055ff] tracking-widest">Q-HASH PROTOCOL</span>
        <span className="text-[#00d2ff] font-bold animate-pulse">ACTIVE</span>
      </div>
      
      <div className="flex-1 flex flex-col gap-1 overflow-hidden">
        {keys.map((key, i) => (
          <div key={i} className="flex justify-between items-center opacity-80" style={{ opacity: 1 - i * 0.15 }}>
            <span className="text-white/60">0x{key.split('-')[0]}</span>
            <span className="text-[#00d2ff] font-bold">{'<->'}</span>
            <span className="text-white/60">0x{key.split('-')[1]}</span>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-1 border-t border-[#0055ff]/30">
        <div className="flex justify-between text-[6px] text-[#0055ff]">
          <span>ENTANGLEMENT: <span className="text-white">99.8%</span></span>
          <span>SHIELD: <span className="text-white">OPT</span></span>
        </div>
        <div className="h-1 w-full bg-[#0055ff]/20 mt-1 rounded-full overflow-hidden">
          <div className="h-full bg-[#00d2ff] w-[99.8%] shadow-[0_0_5px_#00d2ff]"></div>
        </div>
      </div>
    </div>
  );
};

export default QuantumEncryption;
