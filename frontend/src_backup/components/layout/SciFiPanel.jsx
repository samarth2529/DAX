import React from 'react';
import { motion } from 'framer-motion';

const SciFiPanel = ({ title, icon, children, className = '', noBorder = false }) => {
  return (
    <motion.div
      className={`relative flex flex-col glass-panel p-3 overflow-hidden group ${className}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00d2ff]/70 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#00d2ff]/70 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#00d2ff]/70 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00d2ff]/70 pointer-events-none"></div>

      {/* Header */}
      {title && (
        <div className="flex items-center gap-2 mb-2 shrink-0">
          <div className="w-1.5 h-1.5 rounded-full bg-[#00d2ff] shadow-[0_0_6px_#00d2ff] animate-[pulse-glow_2s_ease-in-out_infinite]"></div>
          {icon && <span className="text-[#00d2ff]/80 text-xs">{icon}</span>}
          <h2 className="text-[10px] font-bold tracking-[0.15em] text-[#3b82f6] uppercase font-mono">
            {title}
          </h2>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-[#0055ff]/40 to-transparent ml-1"></div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 relative z-10 overflow-hidden flex flex-col min-h-0">
        {children}
      </div>

      {/* Hover shimmer */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-gradient-to-br from-transparent via-[#00d2ff]/[0.03] to-transparent"></div>
    </motion.div>
  );
};

export default SciFiPanel;
