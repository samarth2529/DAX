import React from 'react';

const SecurityGrid = () => {
  return (
    <div className="flex items-center justify-between w-full h-full">
      <div className="flex flex-col gap-1.5">
        <div>
          <span className="text-[8px] font-mono text-[#3b82f6]/70 uppercase tracking-[0.15em] block">Status</span>
          <span className="neon-cyan font-display font-bold text-sm tracking-widest">SECURE</span>
        </div>
        <div>
          <span className="text-[8px] font-mono text-[#3b82f6]/70 uppercase tracking-[0.15em] block">Threat Level</span>
          <span className="neon-green font-display font-bold text-sm tracking-widest">LOW</span>
        </div>
        <div>
          <span className="text-[8px] font-mono text-[#3b82f6]/70 uppercase tracking-[0.15em] block">Firewall</span>
          <span className="neon-green font-display font-bold text-sm tracking-widest">ACTIVE</span>
        </div>
      </div>

      {/* Shield Icon */}
      <div className="relative w-16 h-16 flex items-center justify-center">
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-12 h-12 text-[#00d2ff] drop-shadow-[0_0_15px_rgba(0,210,255,0.6)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <div className="absolute inset-0 rounded-full border border-[#00d2ff]/20 animate-ping opacity-30"></div>
      </div>
    </div>
  );
};
export default SecurityGrid;
