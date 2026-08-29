import React from 'react';

const AIBrainMap = () => {
  const nodes = [
    { x: 30, y: 40 },
    { x: 60, y: 25 },
    { x: 90, y: 35 },
    { x: 120, y: 20 },
    { x: 150, y: 35 },
    { x: 170, y: 55 },
    { x: 140, y: 70 },
    { x: 100, y: 75 },
    { x: 60, y: 65 },
    { x: 40, y: 50 },
    { x: 80, y: 45 },
    { x: 120, y: 45 },
  ];

  const connections = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 0],
    [1, 10], [10, 11], [11, 4], [10, 7], [11, 6], [2, 10], [3, 11]
  ];

  return (
    <div className="flex flex-col h-full w-full justify-between font-mono relative p-1">
      {/* Top Right Metric */}
      <div className="flex flex-col items-end z-10">
        <span className="text-[6px] text-[#3b82f6]/70 uppercase tracking-widest">VECTOR FLUX</span>
        <span className="text-xs font-bold font-display text-white drop-shadow-[0_0_5px_white]">1.3 <span className="text-[7px] text-[#00d2ff]">OPS</span></span>
      </div>

      {/* Neural Ellipse SVG */}
      <div className="flex-1 flex items-center justify-center my-1 relative">
        <svg viewBox="0 0 200 90" className="w-full h-full max-h-[85px]">
          <ellipse cx="100" cy="45" rx="80" ry="30" fill="none" stroke="#00d2ff" strokeWidth="0.8" strokeOpacity="0.3" strokeDasharray="3 3" />
          
          {connections.map(([f, t], i) => (
            <line key={i} x1={nodes[f].x} y1={nodes[f].y} x2={nodes[t].x} y2={nodes[t].y} stroke="#00d2ff" strokeWidth="0.8" strokeOpacity="0.5" />
          ))}

          {nodes.map((n, i) => (
            <circle key={i} cx={n.x} cy={n.y} r={i % 3 === 0 ? 3 : 2} fill={i % 2 === 0 ? "#00d2ff" : "#ffffff"} className="drop-shadow-[0_0_4px_#00d2ff]" />
          ))}
        </svg>
      </div>

      {/* Bottom Left Metric */}
      <div className="flex flex-col items-start z-10">
        <span className="text-[6px] text-[#3b82f6]/70 uppercase tracking-widest">LEARNING RATE</span>
        <span className="text-xs font-bold font-display neon-cyan">1.7x</span>
      </div>
    </div>
  );
};

export default AIBrainMap;
