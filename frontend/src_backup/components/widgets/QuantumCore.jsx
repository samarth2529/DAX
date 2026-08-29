import React, { useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';

const QuantumCore = ({ micLevel = 0 }) => {
  const canvasRef = useRef(null);
  const micRef = useRef(0);
  
  // Smooth out the mic level changes for fluid animation
  useEffect(() => {
    let animFrame;
    const updateSmoothMic = () => {
      // Interpolate towards target mic level
      micRef.current += (micLevel - micRef.current) * 0.15;
      animFrame = requestAnimationFrame(updateSmoothMic);
    };
    animFrame = requestAnimationFrame(updateSmoothMic);
    return () => cancelAnimationFrame(animFrame);
  }, [micLevel]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    const size = 550;
    canvas.width = size;
    canvas.height = size;
    const cx = size / 2, cy = size / 2;

    let time = 0;

    // Blob parameters
    const numLayers = 4;
    const colors = [
      'rgba(0, 210, 255, ',   // Cyan
      'rgba(0, 100, 255, ',   // Deep Blue
      'rgba(138, 43, 226, ',  // Purple
      'rgba(0, 255, 200, '    // Neon Teal
    ];

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      const mic = micRef.current;
      time += 0.015 + (mic * 0.05); // Speed up based on mic

      // Center deep glow
      const bgGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 200);
      bgGlow.addColorStop(0, `rgba(0,50,150,${0.2 + mic * 0.2})`);
      bgGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, size, size);

      ctx.globalCompositeOperation = 'screen';

      // Draw Siri-like overlapping wavy blobs
      const baseRadius = 40 + (mic * 45);
      
      for (let i = 0; i < numLayers; i++) {
        ctx.beginPath();
        const nodes = 7 + i; // Number of points on the blob
        
        for (let j = 0; j < nodes; j++) {
          const angle = (j / nodes) * Math.PI * 2;
          
          // Organic movement using sine waves offset by time, layer, and angle
          const noise = Math.sin(time * (1 + i * 0.2) + angle * (2 + i)) * Math.cos(time * 0.8 - angle * 3);
          // Mic amplitude drastically increases the noise deformation
          const amplitude = 15 + (mic * 60) + (i * 5); 
          const r = baseRadius + (noise * amplitude);
          
          const x = cx + Math.cos(angle + time * 0.2 * (i % 2 === 0 ? 1 : -1)) * r;
          const y = cy + Math.sin(angle + time * 0.2 * (i % 2 === 0 ? 1 : -1)) * r;
          
          if (j === 0) ctx.moveTo(x, y);
          else {
            // Using bezier curves for smooth blob shapes
            const prevAngle = ((j - 1) / nodes) * Math.PI * 2;
            const prevNoise = Math.sin(time * (1 + i * 0.2) + prevAngle * (2 + i)) * Math.cos(time * 0.8 - prevAngle * 3);
            const prevR = baseRadius + (prevNoise * amplitude);
            const prevX = cx + Math.cos(prevAngle + time * 0.2 * (i % 2 === 0 ? 1 : -1)) * prevR;
            const prevY = cy + Math.sin(prevAngle + time * 0.2 * (i % 2 === 0 ? 1 : -1)) * prevR;
            
            const cpX = (prevX + x) / 2;
            const cpY = (prevY + y) / 2;
            ctx.quadraticCurveTo(prevX, prevY, cpX, cpY);
          }
        }
        
        ctx.closePath();
        
        // Gradient for each blob layer
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, baseRadius * 3);
        grad.addColorStop(0, `${colors[i]} ${0.8 + mic * 0.2})`);
        grad.addColorStop(0.5, `${colors[i]} ${0.2 + mic * 0.1})`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        
        ctx.fillStyle = grad;
        ctx.fill();
        
        // Hard inner edge for tech look
        ctx.lineWidth = 1 + (mic * 2);
        ctx.strokeStyle = `${colors[i]} ${0.5 + mic * 0.5})`;
        ctx.stroke();
      }
      
      // HUD technical lines extending outward from blob
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = 1;
      const numLines = 8;
      for (let k = 0; k < numLines; k++) {
        const angle = (k / numLines) * Math.PI * 2 + time * 0.5;
        const startR = baseRadius + 30 + (mic * 40);
        const endR = startR + 40 + (Math.sin(time * 5 + k) * 20 * mic);
        
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * startR, cy + Math.sin(angle) * startR);
        ctx.lineTo(cx + Math.cos(angle) * endR, cy + Math.sin(angle) * endR);
        ctx.strokeStyle = `rgba(0, 210, 255, ${0.2 + mic * 0.5})`;
        ctx.stroke();
        
        // Tech dots at end of lines
        ctx.beginPath();
        ctx.arc(cx + Math.cos(angle) * endR, cy + Math.sin(angle) * endR, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 255, 255, ${0.5 + mic * 0.5})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  // Complex 2090s JARVIS Rings
  const rings = useMemo(() => [
    { inset: -20, dur: 45, type: 'dashed', w: 1, op: 0.2, dir: 1, dashArray: '1 5', borderColor: '#0055ff' },
    { inset: 5, dur: 35, type: 'solid', w: 2, op: 0.1, dir: 1, borderColor: '#00d2ff' },
    { inset: 22, dur: 25, type: 'dashed', w: 1, op: 0.3, dir: -1, dashArray: '4 8 1 8', borderColor: '#8a2be2' },
    { inset: 45, dur: 38, type: 'solid', w: 1, op: 0.15, dir: 1, borderColor: '#00d2ff', hasMarkers: true },
    { inset: 65, dur: 20, type: 'dashed', w: 4, op: 0.25, dir: -1, dashArray: '10 20 2 20', borderColor: '#00d2ff' },
    { inset: 90, dur: 60, type: 'solid', w: 1, op: 0.2, dir: 1, borderColor: '#0055ff', hasCrosshairs: true },
    { inset: 110, dur: 15, type: 'dashed', w: 2, op: 0.4, dir: -1, dashArray: '30 30', borderColor: '#00d2ff' },
    { inset: 135, dur: 25, type: 'solid', w: 1, op: 0.3, dir: 1, borderColor: '#8a2be2', hasTicks: true },
    { inset: 155, dur: 12, type: 'dashed', w: 6, op: 0.15, dir: -1, dashArray: '1 10', borderColor: '#00d2ff' },
    { inset: 170, dur: 8, type: 'solid', w: 2, op: 0.5, dir: 1, borderColor: '#00ffff' },
  ], []);

  const scale = 1 + micLevel * 0.1;

  return (
    <div className="relative w-full h-full flex items-center justify-center">

      {/* ── Outer HUD Data Displays (JARVIS Style) ── */}
      <div className="absolute z-30 pointer-events-none w-full h-full" style={{ maxWidth: '800px', maxHeight: '600px' }}>
        
        {/* Top Left Arc Data */}
        <div className="absolute top-[15%] left-[20%] text-right border-r-2 border-[#00d2ff]/40 pr-3">
          <span className="text-[8px] font-mono text-[#00d2ff]/80 uppercase tracking-widest block">SYS.FREQ</span>
          <span className="text-xl font-bold text-white font-display">8.42<span className="text-[10px] text-[#00d2ff]"> THz</span></span>
        </div>
        
        {/* Top Right Arc Data */}
        <div className="absolute top-[15%] right-[20%] text-left border-l-2 border-[#00d2ff]/40 pl-3">
          <span className="text-[8px] font-mono text-[#00d2ff]/80 uppercase tracking-widest block">Q.ENTANGLEMENT</span>
          <span className="text-xl font-bold text-white font-display">99.8<span className="text-[10px] text-[#00d2ff]"> %</span></span>
        </div>

        {/* Bottom Left Arc Data */}
        <div className="absolute bottom-[20%] left-[22%] text-right border-r-2 border-[#8a2be2]/40 pr-3">
          <span className="text-[8px] font-mono text-[#8a2be2]/80 uppercase tracking-widest block">NEURAL LINK</span>
          <span className="text-base font-bold text-white font-mono tracking-widest">ACTIVE</span>
        </div>

        {/* Bottom Right Arc Data */}
        <div className="absolute bottom-[20%] right-[22%] text-left border-l-2 border-[#00d2ff]/40 pl-3">
          <span className="text-[8px] font-mono text-[#00d2ff]/80 uppercase tracking-widest block">LATENCY</span>
          <span className="text-xl font-bold text-white font-display">1.2<span className="text-[10px] text-[#00d2ff]"> ms</span></span>
        </div>

      </div>

      {/* ── Title Overlays ── */}
      <div className="absolute top-[2%] left-1/2 -translate-x-1/2 text-center z-30 pointer-events-none flex flex-col items-center gap-1">
        <h2 className="text-3xl font-display font-bold tracking-[0.5em] text-white drop-shadow-[0_0_20px_rgba(0,210,255,0.8)]">D.A.X</h2>
        <div className="flex items-center gap-2">
            <span className="w-8 h-[1px] bg-[#00d2ff]/50"></span>
            <span className="text-[9px] font-mono text-[#00d2ff] tracking-[0.4em] uppercase font-bold">MK-IX Core</span>
            <span className="w-8 h-[1px] bg-[#00d2ff]/50"></span>
        </div>
      </div>

      {/* ── The Ring & Blob System ── */}
      <div className="relative flex items-center justify-center"
        style={{ width: 450, height: 450, transform: `scale(${scale})`, transition: 'transform 0.1s ease-out' }}>
        
        {/* The dynamic Siri Canvas Blob */}
        <canvas ref={canvasRef} className="absolute pointer-events-none z-20" style={{ width: 550, height: 550, left: -50, top: -50 }} />

        {/* HUD Rings */}
        {rings.map((r, i) => (
          <motion.div key={i} className="absolute rounded-full flex items-center justify-center pointer-events-none z-10"
            style={{
              inset: `${r.inset}px`,
              border: r.type === 'dashed' ? 'none' : `${r.w}px solid ${r.borderColor}`,
              opacity: r.op + (micLevel * 0.2),
              boxShadow: r.type === 'solid' && r.op > 0.2 ? `0 0 15px ${r.borderColor}50, inset 0 0 15px ${r.borderColor}50` : 'none',
            }}
            animate={{ rotate: r.dir * 360 }}
            transition={{ duration: r.dur - (micLevel * 5 * r.dir), repeat: Infinity, ease: "linear" }}
          >
            {/* Custom SVG Dashes for precise Iron-Man look */}
            {r.type === 'dashed' && (
               <svg className="absolute w-full h-full" viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
                  <circle cx="50" cy="50" r="49" fill="none" stroke={r.borderColor} strokeWidth={r.w / 2} strokeDasharray={r.dashArray} />
               </svg>
            )}

            {/* Target Crosshairs */}
            {r.hasCrosshairs && (
               <>
                 <div className="absolute top-0 left-1/2 w-0.5 h-6 bg-[#0055ff] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#0055ff]"></div>
                 <div className="absolute bottom-0 left-1/2 w-0.5 h-6 bg-[#0055ff] -translate-x-1/2 translate-y-1/2 shadow-[0_0_10px_#0055ff]"></div>
                 <div className="absolute left-0 top-1/2 w-6 h-0.5 bg-[#0055ff] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#0055ff]"></div>
                 <div className="absolute right-0 top-1/2 w-6 h-0.5 bg-[#0055ff] translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#0055ff]"></div>
               </>
            )}

            {/* Orbiting Tech Markers */}
            {r.hasMarkers && (
                <>
                  <div className="absolute top-0 left-[20%] w-3 h-3 border border-[#00d2ff] bg-black/50 rotate-45 shadow-[0_0_10px_#00d2ff]">
                    <div className="w-full h-full bg-[#00d2ff]/30 animate-pulse"></div>
                  </div>
                  <div className="absolute bottom-0 right-[20%] w-3 h-3 border border-[#00d2ff] bg-black/50 rotate-45 shadow-[0_0_10px_#00d2ff]">
                    <div className="w-full h-full bg-[#00d2ff]/30 animate-pulse"></div>
                  </div>
                </>
            )}

            {/* Measuring Ticks */}
            {r.hasTicks && (
                <svg className="absolute w-full h-full" viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
                  {[...Array(36)].map((_, tickIdx) => (
                    <line key={tickIdx} 
                          x1="50" y1="0" x2="50" y2={tickIdx % 9 === 0 ? "4" : "2"} 
                          stroke="#8a2be2" strokeWidth={tickIdx % 9 === 0 ? "1" : "0.5"} 
                          transform={`rotate(${tickIdx * 10} 50 50)`} />
                  ))}
                </svg>
            )}
          </motion.div>
        ))}

        {/* Central Hexagon Lock */}
        <div className="absolute z-10 opacity-30 flex items-center justify-center pointer-events-none" style={{ transform: `scale(${1 + micLevel * 0.1})` }}>
            <svg width="200" height="200" viewBox="0 0 100 100">
                <polygon points="50,10 90,30 90,70 50,90 10,70 10,30" fill="none" stroke="#00d2ff" strokeWidth="0.5" strokeDasharray="2 4" />
                <polygon points="50,20 75,35 75,65 50,80 25,65 25,35" fill="none" stroke="#00d2ff" strokeWidth="1" />
            </svg>
        </div>

      </div>
    </div>
  );
};

export default QuantumCore;

