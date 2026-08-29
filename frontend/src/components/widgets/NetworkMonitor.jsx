import React from 'react';
import useDaxStore from '../../store/useDaxStore';

const NetworkGraph = ({ label, value = 0, history = [], color, maxVal = 10 }) => {
  const safeHistory = Array.isArray(history) && history.length > 0 ? history : Array(30).fill(0);
  const safeValue = typeof value === 'number' && !isNaN(value) ? value : 0;
  
  const pathD = safeHistory.map((val, i) => {
    const x = (i / Math.max(1, safeHistory.length - 1)) * 180;
    const y = 30 - ((val || 0) / maxVal) * 30; // 30px height max
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');
  const fillD = `${pathD} L 180 30 L 0 30 Z`;

  return (
    <div className="mb-2">
      <div className="flex justify-between items-end mb-1 font-mono">
        <div>
          <span className="text-[7px] text-[#3b82f6]/60 uppercase tracking-[0.1em] block">{label}</span>
          <span className="text-sm font-bold neon-cyan">{value.toFixed(2)} <span className="text-[8px] text-[#3b82f6]">Gbps</span></span>
        </div>
      </div>
      <div className="w-full h-8 relative overflow-hidden">
        <svg className="w-full h-full preserve-3d" viewBox="0 0 180 30" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`netg-${label}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.5" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={fillD} fill={`url(#netg-${label})`} className="transition-all duration-300 ease-linear" />
          <path d={pathD} fill="none" stroke={color} strokeWidth="1.5" className="transition-all duration-300 ease-linear" style={{ filter: `drop-shadow(0 0 4px ${color})` }} />
        </svg>
      </div>
    </div>
  );
};

const NetworkMonitor = () => {
  const { networkDown, networkUp, netDownHistory, netUpHistory } = useDaxStore();

  return (
    <div className="flex flex-col w-full h-full">
      <NetworkGraph label="DOWNLOAD" value={networkDown} history={netDownHistory} color="#00d2ff" maxVal={10} />
      <NetworkGraph label="UPLOAD" value={networkUp} history={netUpHistory} color="#4ade80" maxVal={5} />
      
      <div className="flex justify-between mt-auto pt-1 border-t border-[#0055ff]/20">
        <div>
          <span className="text-[7px] text-[#3b82f6]/60 uppercase block">PING</span>
          <span className="text-xs font-bold text-white">12 <span className="text-[#3b82f6]/60 text-[8px]">ms</span></span>
        </div>
        <div className="text-right">
          <span className="text-[7px] text-[#3b82f6]/60 uppercase block">PACKET LOSS</span>
          <span className="text-xs font-bold neon-green">0.0%</span>
        </div>
      </div>
    </div>
  );
};

export default NetworkMonitor;
