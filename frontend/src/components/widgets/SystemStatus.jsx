import React from 'react';
import useDaxStore from '../../store/useDaxStore';

const SegmentedBar = ({ label, value, color = '#00d2ff' }) => {
  const segments = 15;
  const activeCount = Math.round((value / 100) * segments);

  return (
    <div className="flex items-center gap-3">
      <span className="w-8 text-[10px] font-mono text-[#3b82f6]/80 font-bold">{label}</span>
      <div className="flex-1 flex gap-[2px] h-[6px]">
        {[...Array(segments)].map((_, i) => (
          <div
            key={i}
            className={`flex-1 rounded-[1px] transition-all duration-300 ${
              i < activeCount
                ? 'progress-segment active'
                : 'progress-segment inactive'
            }`}
            style={i < activeCount ? { background: color, boxShadow: `0 0 4px ${color}` } : {}}
          />
        ))}
      </div>
      <span className="w-10 text-right text-xs font-mono font-bold neon-cyan">{value}%</span>
    </div>
  );
};

const SystemStatus = () => {
  const { cpuUsage, gpuUsage, ramUsage, ssdUsage } = useDaxStore();

  return (
    <div className="flex flex-col gap-3 w-full h-full">
      <SegmentedBar label="CPU" value={Math.round(cpuUsage || 0)} />
      <SegmentedBar label="GPU" value={Math.round(gpuUsage || 0)} />
      <SegmentedBar label="RAM" value={Math.round(ramUsage || 0)} />
      <SegmentedBar label="SSD" value={Math.round(ssdUsage || 0)} />

      <div className="mt-auto flex flex-col gap-1.5 pt-2 border-t border-[#0055ff]/20">
        <div className="flex justify-between text-[9px] font-mono">
          <span className="text-[#3b82f6]/70">TEMPERATURE</span>
          <span className="neon-cyan font-bold">{Math.round(40 + (cpuUsage || 0) * 0.3)} °C</span>
        </div>
        <div className="flex justify-between text-[9px] font-mono">
          <span className="text-[#3b82f6]/70">FAN SPEED</span>
          <span className="neon-green font-bold">{Math.round(1000 + (cpuUsage || 0) * 15)} RPM</span>
        </div>
      </div>
    </div>
  );
};
export default SystemStatus;
