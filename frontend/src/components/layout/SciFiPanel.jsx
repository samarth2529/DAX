import React from 'react';
import { motion } from 'framer-motion';
import useDaxStore from '../../store/useDaxStore';

const SciFiPanel = ({ widgetId, title, icon, children, className = '', noBorder = false }) => {
  const { isLayoutUnlocked, deleteWidget } = useDaxStore();

  return (
    <motion.div
      className={`relative flex flex-col p-3 overflow-hidden group h-full w-full ${className} ${
        noBorder ? 'border-0 bg-transparent shadow-none' : 'glass-panel scanlines'
      } ${
        isLayoutUnlocked ? 'ring-1 ring-amber-400/60 shadow-[0_0_15px_rgba(245,158,11,0.25)]' : ''
      }`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* ── High-Tech Brackets ── */}
      {!noBorder && (
        <>
          <div className="tech-bracket tech-bracket-tl"></div>
          <div className="tech-bracket tech-bracket-tr"></div>
          <div className="tech-bracket tech-bracket-bl"></div>
          <div className="tech-bracket tech-bracket-br"></div>
        </>
      )}

      {/* ── PROMINENT RED DELETE BUTTON (When Layout is Unlocked) ── */}
      {isLayoutUnlocked && widgetId && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            deleteWidget(widgetId);
          }}
          onMouseDown={(e) => e.stopPropagation()}
          className="absolute top-1.5 right-1.5 z-50 pointer-events-auto bg-red-600 hover:bg-red-500 text-white font-mono text-[9px] font-black px-2 py-0.5 rounded border-2 border-red-300 shadow-[0_0_12px_rgba(239,68,68,1)] flex items-center gap-1 hover:scale-110 transition-all cursor-pointer"
          title="Delete / Remove Widget"
        >
          <span>✕</span>
          <span>DELETE</span>
        </button>
      )}

      {/* ── Internal Hex Grid Background (Only if not noBorder) ── */}
      {!noBorder && (
        <div className="absolute inset-0 pointer-events-none opacity-5" 
             style={{ backgroundImage: 'radial-gradient(circle at center, #00d2ff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
      )}

      {/* ── Header ── */}
      {title && (
        <div className={`flex items-center gap-2 mb-2 shrink-0 pb-1 relative z-20 drag-handle cursor-grab active:cursor-grabbing pr-16 ${
          noBorder ? 'border-b-0' : 'border-b border-[#00d2ff]/30'
        }`}>
          <div className="flex flex-col gap-0.5">
            <div className="w-2 h-0.5 bg-[#00d2ff]"></div>
            <div className="w-4 h-0.5 bg-[#00d2ff]"></div>
          </div>
          {icon && <span className="text-[#00d2ff]/80 text-xs">{icon}</span>}
          
          <h2 className="text-[11px] font-bold tracking-[0.2em] uppercase font-display neon-cyan truncate">
            {title}
          </h2>

          <div className="flex-1"></div>

          {/* Tech Data Code */}
          {!isLayoutUnlocked && (
            <div className="text-[7px] font-mono text-[#0055ff] tracking-widest uppercase">
              SYS.{Math.floor(Math.random() * 999)}
            </div>
          )}
        </div>
      )}

      {/* ── Content ── */}
      <div className="flex-1 relative z-10 overflow-hidden flex flex-col min-h-0">
        {children}
      </div>

      {/* ── Scanning Line Effect (Only if not noBorder) ── */}
      {!noBorder && (
        <div className="absolute left-0 right-0 h-8 bg-gradient-to-b from-transparent via-[#00d2ff]/10 to-transparent pointer-events-none animate-[hud-scan_3s_linear_infinite]"></div>
      )}
    </motion.div>
  );
};

export default SciFiPanel;
