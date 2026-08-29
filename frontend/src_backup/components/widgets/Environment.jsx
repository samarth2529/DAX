import React from 'react';
import { GripHorizontal } from 'lucide-react';

const Environment = () => {
  return (
    <div className="glass-panel p-4 flex flex-col gap-3 relative overflow-hidden h-full w-full">
      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-dax-cyan"></div>
      
      <div className="flex justify-between items-center border-b border-dax-cyan/30 pb-2 mb-2">
        <h2 className="text-lg font-bold tracking-widest text-dax-cyan uppercase drop-shadow-[0_0_5px_rgba(0,255,255,0.8)]">Environment</h2>
        <GripHorizontal className="drag-handle w-5 h-5 text-dax-cyan/50 cursor-grab hover:text-dax-cyan active:cursor-grabbing" />
      </div>
      
      <div className="flex-1 grid grid-cols-2 gap-y-4 gap-x-4 text-sm font-mono mt-2 place-content-center">
        <div className="flex flex-col border-l-2 border-dax-cyan/30 pl-2">
          <span className="text-dax-cyan/70 uppercase text-[10px] md:text-xs">Temp</span>
          <span className="text-xl md:text-2xl text-white font-light drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">30°C</span>
        </div>
        <div className="flex flex-col border-l-2 border-dax-cyan/30 pl-2">
          <span className="text-dax-cyan/70 uppercase text-[10px] md:text-xs">Humidity</span>
          <span className="text-xl md:text-2xl text-white font-light drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">35%</span>
        </div>
        <div className="flex flex-col border-l-2 border-dax-cyan/30 pl-2">
          <span className="text-dax-cyan/70 uppercase text-[10px] md:text-xs">Wind</span>
          <span className="text-xl md:text-2xl text-white font-light drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">8 km/h</span>
        </div>
        <div className="flex flex-col border-l-2 border-dax-cyan/30 pl-2">
          <span className="text-dax-cyan/70 uppercase text-[10px] md:text-xs">Air Qual</span>
          <span className="text-xl md:text-2xl text-green-400 font-light drop-shadow-[0_0_8px_rgba(74,222,128,0.8)]">Good</span>
        </div>
      </div>
    </div>
  );
};
export default Environment;
