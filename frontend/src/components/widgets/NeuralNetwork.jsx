import React from 'react';

const NeuralNetwork = () => {
  // Pre-calculated node coordinates for high performance and zero runtime layout errors
  const nodes = [
    { cx: 30, cy: 50, r: 3 },
    { cx: 60, cy: 35, r: 4 },
    { cx: 100, cy: 25, r: 3 },
    { cx: 140, cy: 30, r: 5 },
    { cx: 180, cy: 45, r: 3 },
    { cx: 210, cy: 60, r: 4 },
    { cx: 230, cy: 80, r: 3 },
    { cx: 200, cy: 100, r: 4 },
    { cx: 150, cy: 110, r: 3 },
    { cx: 100, cy: 115, r: 5 },
    { cx: 50, cy: 100, r: 3 },
    { cx: 30, cy: 75, r: 4 },
    { cx: 80, cy: 65, r: 3 },
    { cx: 120, cy: 55, r: 4 },
    { cx: 160, cy: 70, r: 3 },
  ];

  const connections = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6],
    [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 0],
    [1, 12], [2, 13], [3, 14], [12, 13], [13, 14], [12, 8], [13, 9]
  ];

  return (
    <div className="flex flex-col h-full w-full select-none">
      {/* SVG Neural Ring */}
      <div className="flex-1 relative flex items-center justify-center overflow-hidden min-h-0">
        <svg viewBox="0 0 260 140" className="w-full h-full max-h-[140px] preserve-3d">
          <defs>
            <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Elliptical Orbits */}
          <ellipse cx="130" cy="70" rx="100" ry="45" fill="none" stroke="#00d2ff" strokeWidth="0.8" strokeOpacity="0.3" strokeDasharray="4 4" />
          <ellipse cx="130" cy="70" rx="60" ry="25" fill="none" stroke="#0055ff" strokeWidth="0.8" strokeOpacity="0.4" />

          {/* Connection Lines */}
          {connections.map(([fromIdx, toIdx], i) => {
            const p1 = nodes[fromIdx];
            const p2 = nodes[toIdx];
            return (
              <line
                key={i}
                x1={p1.cx}
                y1={p1.cy}
                x2={p2.cx}
                y2={p2.cy}
                stroke="#00d2ff"
                strokeWidth="0.6"
                strokeOpacity="0.4"
              />
            );
          })}

          {/* Nodes */}
          {nodes.map((node, i) => (
            <g key={i}>
              <circle
                cx={node.cx}
                cy={node.cy}
                r={node.r + 2}
                fill="#00d2ff"
                fillOpacity="0.2"
              />
              <circle
                cx={node.cx}
                cy={node.cy}
                r={node.r}
                fill="#00d2ff"
                filter="url(#glow-cyan)"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Metrics at bottom */}
      <div className="flex justify-between items-end pb-1 px-1 border-t border-[#0055ff]/30 text-[8px] font-mono mt-1 shrink-0">
        <div className="flex flex-col">
          <span className="text-[#3b82f6]/70 uppercase tracking-widest">ACTIVITY</span>
          <span className="text-[#00d2ff] font-bold">OPTIMAL</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[#3b82f6]/70 uppercase tracking-widest">NEURONS</span>
          <span className="text-white font-bold">14.2B</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[#3b82f6]/70 uppercase tracking-widest">SYNAPSES</span>
          <span className="text-white font-bold">1.8T</span>
        </div>
      </div>
    </div>
  );
};

export default NeuralNetwork;
