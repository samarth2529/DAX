import React from 'react';
import useDaxStore from '../../store/useDaxStore';

const BottomTicker = () => {
  const { sysStats, networkData } = useDaxStore();
  
  return (
    <div className="glass-panel py-3 px-6 flex justify-between items-center text-xs font-mono w-full overflow-hidden border-t-2 border-t-dax-cyan/50 shadow-[0_-5px_15px_rgba(0,255,255,0.1)] rounded-b-none">
      <span className="flex items-center gap-2">
        <svg className="w-4 h-4 text-dax-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>
        <span className="text-dax-cyan/70">GPU:</span> <span className="text-white drop-shadow-[0_0_2px_white]">{sysStats.temperature}°C</span>
      </span>
      <span className="text-dax-cyan/30">|</span>
      <span className="flex items-center gap-2">
        <svg className="w-4 h-4 text-dax-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>
        <span className="text-dax-cyan/70">NET:</span> <span className="text-white drop-shadow-[0_0_2px_white]">{networkData[networkData.length-1]?.value} Mbps</span>
      </span>
      <span className="text-dax-cyan/30">|</span>
      <span className="flex items-center gap-2">
        <svg className="w-4 h-4 text-dax-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
        <span className="text-dax-cyan/70">PING:</span> <span className="text-white drop-shadow-[0_0_2px_white]">{sysStats.ping}</span>
      </span>
      <span className="text-dax-cyan/30">|</span>
      <span className="flex items-center gap-2">
        <svg className="w-4 h-4 text-dax-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
        <span className="text-dax-cyan/70">VRAM:</span> <span className="text-white drop-shadow-[0_0_2px_white]">{sysStats.vram}</span>
      </span>
      <span className="text-dax-cyan/30">|</span>
      <span className="flex items-center gap-2">
        <svg className="w-4 h-4 text-dax-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        <span className="text-dax-cyan/70">UPTIME:</span> <span className="text-white drop-shadow-[0_0_2px_white]">99.9%</span>
      </span>
      <span className="text-dax-cyan/30">|</span>
      <span className="flex items-center gap-2">
        <svg className="w-4 h-4 text-dax-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
        <span className="text-dax-cyan/70">TOKENS/S:</span> <span className="text-white drop-shadow-[0_0_2px_white]">{sysStats.tokensPerSec}</span>
      </span>
    </div>
  );
};
export default BottomTicker;
