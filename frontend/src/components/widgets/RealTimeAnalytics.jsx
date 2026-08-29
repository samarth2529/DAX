import React from 'react';
import useDaxStore from '../../store/useDaxStore';

const MiniGraph = ({ title, value, history, color }) => {
  const safeHistory = (Array.isArray(history) && history.length > 0) ? history : Array(30).fill(0);
  const safeValue = typeof value === 'number' && !isNaN(value) ? value : 0;
  
  // Map history values (0-100) to SVG coordinates (0-40 height, 0-180 width)
  const pathD = safeHistory.map((val, i) => {
    const x = (i / Math.max(1, safeHistory.length - 1)) * 180;
    const y = 40 - (Math.min(100, Math.max(0, val || 0)) / 100) * 40;
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');
  
  const fillD = `${pathD} L 180 40 L 0 40 Z`;

  return (
    <div className="flex flex-col flex-1 border-r border-[#0055ff]/15 last:border-0 px-3 min-w-0">
      <div className="flex justify-between items-center mb-1 font-mono">
        <span className="text-[7px] text-[#3b82f6]/60 uppercase tracking-[0.15em]">{title}</span>
        <span className="text-xs font-bold neon-cyan font-display">{Math.round(value)}%</span>
      </div>
      <div className="flex-1 w-full relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: `linear-gradient(rgba(0,85,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,85,255,0.1) 1px, transparent 1px)`, backgroundSize: '10px 10px' }}></div>
        <svg className="w-full h-full preserve-3d" viewBox="0 0 180 40" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`g-${title.replace(/\s/g, '')}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.4" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={fillD} fill={`url(#g-${title.replace(/\s/g, '')})`} className="transition-all duration-300 ease-linear" />
          <path d={pathD} fill="none" stroke={color} strokeWidth="1.5" className="transition-all duration-300 ease-linear" style={{ filter: `drop-shadow(0 0 4px ${color})` }} />
        </svg>
      </div>
    </div>
  );
};

const RealTimeAnalytics = () => {
  const { cpuUsage, cpuHistory, gpuUsage, gpuHistory, ramUsage, ramHistory, ssdUsage, ssdHistory } = useDaxStore();

  return (
    <div className="w-full h-full flex py-1">
      <MiniGraph title="CPU USAGE" value={cpuUsage} history={cpuHistory} color="#00d2ff" />
      <MiniGraph title="GPU USAGE" value={gpuUsage} history={gpuHistory} color="#3b82f6" />
      <MiniGraph title="RAM USAGE" value={ramUsage} history={ramHistory} color="#8a2be2" />
      <MiniGraph title="SSD USAGE" value={ssdUsage} history={ssdHistory} color="#00d2ff" />
    </div>
  );
};

export default RealTimeAnalytics;
