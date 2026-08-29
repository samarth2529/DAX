import React from 'react';
import useDaxStore from '../../store/useDaxStore';
import { GripHorizontal } from 'lucide-react';

const VoiceEngine = () => {
  const { sysStats } = useDaxStore();
  
  return (
    <div className="glass-panel p-4 flex flex-col gap-3 relative overflow-hidden h-full w-full">
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-dax-cyan"></div>
      
      <div className="flex justify-between items-center border-b border-dax-cyan/30 pb-2 mb-2">
        <h2 className="text-lg font-bold tracking-widest text-dax-cyan uppercase drop-shadow-[0_0_5px_rgba(0,255,255,0.8)]">Voice Engine</h2>
        <GripHorizontal className="drag-handle w-5 h-5 text-dax-cyan/50 cursor-grab hover:text-dax-cyan active:cursor-grabbing" />
      </div>
      
      <div className="flex justify-between items-center text-sm font-mono mt-auto">
        <span className="text-dax-cyan/70 uppercase">Status</span>
        <span className={sysStats.whisperStatus === 'Listening...' ? 'text-green-400 animate-pulse font-bold' : 'text-dax-cyan'}>[{sysStats.whisperStatus}]</span>
      </div>
      <div className="flex justify-between items-center text-sm font-mono">
        <span className="text-dax-cyan/70 uppercase">Wake Word</span>
        <span className="text-dax-cyan font-bold">"DAX"</span>
      </div>
      
      {/* Fake waveform */}
      <div className="flex-1 w-full flex items-end justify-center gap-1 mt-4 min-h-[40px]">
         {[...Array(30)].map((_, i) => (
            <div 
              key={i} 
              className="w-1 bg-dax-cyan rounded-t animate-[pulse_1s_ease-in-out_infinite]" 
              style={{
                height: `${Math.max(10, Math.random() * 100)}%`,
                animationDelay: `${i * 0.05}s`,
                opacity: Math.random() * 0.5 + 0.5
              }}
            ></div>
         ))}
      </div>
    </div>
  );
};
export default VoiceEngine;
