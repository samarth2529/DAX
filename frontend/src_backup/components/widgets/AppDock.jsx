import React from 'react';

const AppDock = () => {
  const apps = [
    { 
      name: 'BROWSER', 
      icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9',
      action: () => window.open('https://google.com', '_blank')
    },
    { 
      name: 'FILES', 
      icon: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z',
      action: () => alert('File system access not available in browser mock.')
    },
    { 
      name: 'WHATSAPP', 
      icon: 'M3 21l1.65-3.8a9 9 0 113.4 2.9L3 21zm5.5-12.5c-.2-.5-.4-.5-.6-.5s-.4 0-.6 0-.5.2-.7.4c-.2.2-.8.8-.8 1.9s.8 2.2.9 2.3c.1.2 1.6 2.4 3.8 3.3.5.2 1 .4 1.3.5.5.2.9.1 1.2.1.4-.1 1.1-.4 1.3-.9s.2-.9.1-1c-.1-.1-.3-.2-.6-.3s-1.8-.9-2.1-1c-.3-.1-.5-.2-.7.1s-.8 1-.9 1.2c-.2.2-.4.2-.7.1s-1.3-.5-2.4-1.5c-.8-.7-1.4-1.6-1.6-2s-.1-.5.1-.7c.1-.2.3-.3.4-.5.2-.2.3-.3.4-.5.1-.2 0-.4 0-.5s-.7-1.7-.9-2.1z', // Approximate WhatsApp icon
      action: () => window.open('https://web.whatsapp.com', '_blank')
    },
    { 
      name: 'YOUTUBE', 
      icon: 'M21.582 6.186a2.6 2.6 0 00-1.83-1.838C18.136 4 12 4 12 4s-6.136 0-7.752.348A2.6 2.6 0 002.418 6.186C2 7.8 2 12 2 12s0 4.2.418 5.814a2.6 2.6 0 001.83 1.838C5.864 20 12 20 12 20s6.136 0 7.752-.348a2.6 2.6 0 001.83-1.838C22 16.2 22 12 22 12s0-4.2-.418-5.814zM9.5 15.5v-7l6 3.5-6 3.5z',
      action: () => window.open('https://youtube.com', '_blank')
    },
  ];

  const DockIcon = ({ app }) => (
    <div
      className="flex flex-col items-center gap-1 cursor-pointer group"
      onClick={app.action}
    >
      <div className="w-12 h-12 glass-panel flex items-center justify-center !p-0 !rounded-lg group-hover:!border-[#00d2ff]/80 group-hover:shadow-[0_0_20px_rgba(0,210,255,0.6)] group-hover:-translate-y-2 transition-all duration-300">
        <svg className="w-6 h-6 text-[#00d2ff] group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={app.icon} />
        </svg>
      </div>
      <span className="text-[8px] font-mono tracking-[0.15em] text-[#3b82f6]/60 group-hover:text-[#00d2ff] transition-colors">{app.name}</span>
    </div>
  );

  return (
    <div className="flex items-center justify-center w-full gap-4 relative">
      {/* Trapezoid background */}
      <div className="absolute w-[95%] h-20 bottom-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(0,85,255,0.06) 0%, rgba(0,85,255,0.02) 100%)',
          clipPath: 'polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)',
          border: '1px solid rgba(0, 210, 255, 0.2)',
        }}
      ></div>

      <div className="flex gap-4 relative z-10">
        <DockIcon app={apps[0]} />
        <DockIcon app={apps[1]} />
      </div>

      {/* Center DAX Orb */}
      <div
        className="relative z-20 w-[72px] h-[72px] rounded-full flex items-center justify-center cursor-pointer mx-3 group"
        onClick={() => {}}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#0055ff]/40 to-[#00d2ff]/20 border-2 border-[#00d2ff] shadow-[0_0_40px_rgba(0,210,255,0.8),inset_0_0_25px_rgba(0,85,255,0.4)] group-hover:shadow-[0_0_60px_rgba(0,210,255,1),inset_0_0_35px_rgba(0,85,255,0.6)] group-hover:scale-105 transition-all"></div>
        <div className="absolute inset-3 rounded-full border border-dashed border-[#00d2ff]/60 animate-[spin-slow_8s_linear_infinite]"></div>
        <span className="text-white font-display font-bold text-base tracking-widest drop-shadow-[0_0_10px_#ffffff] z-10">DAX</span>
      </div>

      <div className="flex gap-4 relative z-10">
        <DockIcon app={apps[2]} />
        <DockIcon app={apps[3]} />
      </div>
    </div>
  );
};

export default AppDock;
