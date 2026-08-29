import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useDaxStore from './store/useDaxStore';
import QuantumCore from './components/widgets/QuantumCore';
import SciFiPanel from './components/layout/SciFiPanel';
import HolographicEarth from './components/widgets/HolographicEarth';
import AIBrainMap from './components/widgets/AIBrainMap';
import SystemStatus from './components/widgets/SystemStatus';
import VoiceMatrix from './components/widgets/VoiceMatrix';
import SecurityGrid from './components/widgets/SecurityGrid';
import AppDock from './components/widgets/AppDock';
import TerminalWidget from './components/widgets/TerminalWidget';
import NetworkMonitor from './components/widgets/NetworkMonitor';
import RealTimeAnalytics from './components/widgets/RealTimeAnalytics';
import AmbientBackground from './components/widgets/AmbientBackground';
import LoginScreen from './components/LoginScreen';
import BootSequence from './components/widgets/BootSequence';
import './App.css';

const DraggablePanel = ({ id, children, defaultStyle }) => {
  const { layoutEditMode, panelPositions, updatePanelPosition, panelSizes, updatePanelSize } = useDaxStore();
  const pos = panelPositions[id] || { x: 0, y: 0 };
  const savedSize = panelSizes?.[id] || null;
  const [localSize, setLocalSize] = useState(savedSize);
  const panelRef = useRef(null);

  // Sync state if store is reset
  useEffect(() => {
    setLocalSize(savedSize);
  }, [savedSize]);

  return (
    <motion.div
      ref={panelRef}
      className="absolute z-20 pointer-events-auto"
      style={{
        ...defaultStyle,
        width: localSize ? `${localSize.w}px` : defaultStyle.width,
        height: localSize ? `${localSize.h}px` : defaultStyle.height,
      }}
      drag={layoutEditMode}
      dragMomentum={false}
      initial={false}
      animate={{ x: pos.x, y: pos.y }}
      onDragEnd={(e, info) => {
        updatePanelPosition(id, {
          x: pos.x + info.offset.x,
          y: pos.y + info.offset.y
        });
      }}
      whileDrag={{ scale: 1.02, zIndex: 50, filter: 'brightness(1.2)' }}
    >
      {layoutEditMode && (
        <div className="absolute -top-3 -right-3 z-50 w-6 h-6 bg-[#00d2ff] rounded-full text-[#020617] flex items-center justify-center cursor-move shadow-[0_0_10px_#00d2ff]">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16"></path></svg>
        </div>
      )}
      
      {layoutEditMode && (
        <motion.div 
          drag
          dragMomentum={false}
          onPointerDown={(e) => e.stopPropagation()} // Prevent triggering panel move
          onDragStart={() => {
            if (!localSize && panelRef.current) {
              const rect = panelRef.current.getBoundingClientRect();
              setLocalSize({ w: rect.width, h: rect.height });
            }
          }}
          onDrag={(e, info) => {
            setLocalSize(prev => {
              if (!prev) return null;
              // Add a min-width/height floor to prevent collapsing
              return { w: Math.max(150, prev.w + info.delta.x), h: Math.max(80, prev.h + info.delta.y) };
            });
          }}
          onDragEnd={() => {
            if (localSize) updatePanelSize(id, localSize);
          }}
          className="absolute -bottom-2 -right-2 w-6 h-6 z-50 cursor-se-resize flex items-end justify-end pointer-events-auto group"
        >
          {/* Glowing resize bracket handle */}
          <div className="w-4 h-4 border-b-2 border-r-2 border-[#00d2ff] group-hover:border-white shadow-[2px_2px_10px_#00d2ff] group-hover:shadow-[2px_2px_15px_#fff] transition-colors rounded-br"></div>
        </motion.div>
      )}

      <div className={`w-full h-full ${layoutEditMode ? 'opacity-90 pointer-events-none' : ''}`}>
        {children}
      </div>
    </motion.div>
  );
};

// A mock modal to show interaction
const MockModal = ({ isOpen, onClose, title }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020617]/80 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <div 
          className="glass-panel p-6 w-[400px] flex flex-col gap-4 border border-[#00d2ff]/40 shadow-[0_0_30px_rgba(0,210,255,0.2)] rounded-lg"
          onClick={e => e.stopPropagation()}
        >
          <div className="flex justify-between items-center border-b border-[#00d2ff]/20 pb-2">
            <h2 className="text-lg font-display font-bold neon-cyan uppercase">{title}</h2>
            <button onClick={onClose} className="text-white hover:text-[#00d2ff] transition-colors">✕</button>
          </div>
          <div className="py-8 flex flex-col items-center justify-center gap-2">
             <div className="w-8 h-8 border-2 border-t-[#00d2ff] border-r-[#00d2ff] border-b-transparent border-l-transparent rounded-full animate-spin"></div>
             <p className="text-xs font-mono text-[#3b82f6]/80 uppercase tracking-widest mt-2">Connecting to Quantum Mainframe...</p>
          </div>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

function App() {
  const { tickData, addLog, layoutEditMode, toggleEditMode, resetLayout } = useDaxStore();
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isBooting, setIsBooting] = useState(false);


  useEffect(() => {
    const update = () => {
      tickData();
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }));
      setDate(now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' }).toUpperCase());
    };
    update();
    const iv = setInterval(update, 1000);
    return () => clearInterval(iv);
  }, [tickData]);

  // Connect to Python Backend on Mount
  useEffect(() => {
    const { connectBackend, socket } = useDaxStore.getState();
    if (!socket) {
      connectBackend();
    }
  }, []);

  const [micLevel, setMicLevel] = useState(0);
  const daxStatus = useDaxStore(state => state.daxStatus);

  // Derive Quantum Core micLevel from DAX Backend Status
  useEffect(() => {
    let iv;
    if (daxStatus === 'LISTENING') {
      iv = setInterval(() => setMicLevel(Math.random() * 0.8 + 0.2), 50);
    } else if (daxStatus === 'THINKING') {
      iv = setInterval(() => setMicLevel(Math.sin(Date.now() / 200) * 0.4 + 0.4), 50);
    } else if (daxStatus === 'SPEAKING') {
      iv = setInterval(() => setMicLevel(Math.random()), 40);
    } else {
      setMicLevel(0.05); // IDLE
    }
    return () => clearInterval(iv);
  }, [daxStatus]);

  const [activeModal, setActiveModal] = useState(null);

  const handleDockClick = (appName) => {
    if (layoutEditMode) return;
    addLog(`> Executing launch sequence for ${appName}...`);
    setActiveModal(appName);
    setTimeout(() => setActiveModal(null), 3000);
  };

  return (
    <>
      {!isAuthenticated && !isBooting && <LoginScreen onLogin={() => setIsBooting(true)} />}
      
      {isBooting && <BootSequence onComplete={() => { setIsBooting(false); setIsAuthenticated(true); }} />}
      
      {isAuthenticated && !isBooting && (
        <div className="h-screen w-screen overflow-hidden bg-black relative">
          <AmbientBackground />
          {/* Deep black gradient overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,20,50,0.5)_0%,rgba(0,0,0,0.95)_75%)] z-[1] pointer-events-none"></div>

          <MockModal isOpen={!!activeModal} onClose={() => setActiveModal(null)} title={activeModal} />

      {/* ── HEADER ── */}
      <div className="absolute top-0 left-0 right-0 z-30 flex justify-between items-center px-6 py-2.5 pointer-events-auto" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 100%)', borderBottom: '1px solid rgba(0,85,255,0.15)' }}>
        <div className="flex items-center gap-3 w-[250px]">
          <h1 className="text-3xl font-display font-bold neon-cyan tracking-[0.3em]">DAX</h1>
          <p className="text-[8px] font-mono text-[#3b82f6]/70 tracking-[0.15em] uppercase">Quantum Intelligence Interface</p>
        </div>
        
        <div className="flex flex-col items-center flex-1">
          <span className="text-xl font-mono font-bold neon-cyan tracking-[0.3em]">{time}</span>
          <span className="text-[8px] font-mono text-[#3b82f6]/60 tracking-[0.2em]">{date}</span>
          <div className="flex gap-4 text-[10px] font-mono tracking-widest text-[#3b82f6] uppercase mt-2">
            <button 
              onClick={toggleEditMode}
              className={`cursor-pointer transition-all flex items-center gap-2 px-4 py-1.5 rounded-lg border-2 font-bold ${layoutEditMode ? 'bg-[#00d2ff]/30 text-white border-[#00d2ff] shadow-[0_0_15px_#00d2ff]' : 'hover:text-[#00d2ff] border-[#00d2ff]/50 bg-[#00d2ff]/10 hover:bg-[#00d2ff]/20'}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
              {layoutEditMode ? 'SAVE LAYOUT' : 'EDIT LAYOUT'}
            </button>
            {layoutEditMode && (
              <button onClick={resetLayout} className="cursor-pointer transition-all flex items-center gap-1.5 px-4 py-1.5 rounded-lg border-2 border-red-500 text-red-400 bg-red-500/10 hover:bg-red-500/30 hover:text-white font-bold shadow-[0_0_15px_rgba(239,68,68,0.5)]">
                RESET TO DEFAULT
              </button>
            )}
          </div>
        </div>
        
        <div className="flex items-center justify-end gap-4 w-[250px]">
          <div className="text-right">
            <p className="text-[7px] font-mono text-[#3b82f6]/60 uppercase">User</p>
            <p className="text-xs font-display font-bold text-white tracking-widest cursor-pointer hover:text-[#00d2ff] transition-colors" onClick={() => addLog('> Authenticating User: SAMARTH...')}>SAMARTH</p>
          </div>
          <div className="w-8 h-8 rounded-full border border-[#00d2ff]/30 bg-[#00d2ff]/10 flex items-center justify-center cursor-pointer hover:bg-[#00d2ff]/20 shadow-[0_0_10px_rgba(0,210,255,0.15)] transition-all" onClick={() => addLog('> User profile accessed.')}>
            <svg className="w-4 h-4 text-[#00d2ff]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
          </div>
          <div className="w-24 ml-2">
            <div className="flex justify-between text-[7px] font-mono text-[#3b82f6]/60 mb-1"><span>POWER</span><span className="neon-cyan font-bold">100%</span></div>
            <div className="flex gap-[2px]">
               {[...Array(10)].map((_, i) => (
                  <div key={i} className="h-1 flex-1 bg-[#00d2ff] shadow-[0_0_4px_#00d2ff] rounded-[1px]"></div>
               ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── QUANTUM CORE ── */}
      <div className="absolute inset-0 z-[2] pointer-events-none pt-[75px] pb-[115px]">
        <QuantumCore micLevel={micLevel} />
      </div>

      {/* ═══ LEFT COLUMN ═══ */}
      <DraggablePanel id="systemStatus" defaultStyle={{ top: '80px', left: '20px', width: '260px', height: '130px' }}>
        <SciFiPanel title="System Status" className="h-full">
          <SystemStatus />
        </SciFiPanel>
      </DraggablePanel>

      <DraggablePanel id="neuralNetwork" defaultStyle={{ top: '230px', left: '20px', width: '260px', height: '170px' }}>
        <SciFiPanel title="Neural Network" className="h-full">
          <div className="flex flex-col h-full">
            <div className="flex-1 min-h-0"><AIBrainMap /></div>
            <div className="flex justify-between font-mono text-[8px] mt-2 pt-2 border-t border-[#0055ff]/20">
              <div><span className="text-[#3b82f6]/60 block">ACTIVITY</span><span className="neon-cyan text-lg font-display font-bold">82%</span></div>
              <div><span className="text-[#3b82f6]/60 block">NEURONS</span><span className="neon-cyan font-bold text-[11px]">16.8B</span></div>
              <div className="text-right"><span className="text-[#3b82f6]/60 block">SYNAPSES</span><span className="neon-cyan font-bold text-[11px]">102.4T</span></div>
            </div>
          </div>
        </SciFiPanel>
      </DraggablePanel>

      <DraggablePanel id="voiceMatrix" defaultStyle={{ top: '420px', left: '20px', width: '260px', height: '100px' }}>
        <SciFiPanel title="Voice Matrix" className="h-full">
          <VoiceMatrix />
        </SciFiPanel>
      </DraggablePanel>

      <DraggablePanel id="commandTerminal" defaultStyle={{ top: '540px', left: '20px', width: '260px', height: 'calc(100vh - 680px)' }}>
        <SciFiPanel title="Command Terminal" className="h-full">
          <div className="w-full h-full overflow-hidden"><TerminalWidget /></div>
        </SciFiPanel>
      </DraggablePanel>

      {/* ═══ RIGHT COLUMN ═══ */}
      <DraggablePanel id="holographicEarth" defaultStyle={{ top: '80px', left: 'calc(100vw - 280px)', width: '260px', height: '220px' }}>
        <div className="w-full h-full relative">
           <HolographicEarth />
        </div>
      </DraggablePanel>

      <DraggablePanel id="calendar" defaultStyle={{ top: '320px', left: 'calc(100vw - 280px)', width: '260px', height: '150px' }}>
        <SciFiPanel title="Calendar" className="h-full">
          <div className="flex flex-col gap-1.5 h-full overflow-hidden">
            <div className="flex justify-between items-center mb-1 shrink-0">
              <span className="text-[9px] font-display font-bold text-white tracking-widest">TODAY</span>
              <div className="flex gap-2 text-[#3b82f6]/50 text-sm">
                <span className="cursor-pointer hover:text-[#00d2ff] hover:scale-110 transition-transform" onClick={() => addLog('> Calendar: Previous day')}>‹</span>
                <span className="cursor-pointer hover:text-[#00d2ff] hover:scale-110 transition-transform" onClick={() => addLog('> Calendar: Next day')}>›</span>
              </div>
            </div>
            {[
              { t: 'Project DAX Review', time: '10:00 AM - 11:30 AM', c: '#00d2ff' },
              { t: 'AI Research Meeting', time: '01:00 PM - 02:00 PM', c: '#8a2be2' },
              { t: 'Client Presentation', time: '04:00 PM - 05:00 PM', c: '#0055ff' },
            ].map((ev, i) => (
              <div key={i} className="p-1.5 rounded border-l-2 cursor-pointer hover:bg-white/10 transition-colors group shrink-0"
                style={{ borderColor: ev.c, background: `${ev.c}10` }}
                onClick={() => handleDockClick(ev.t)}>
                <span className="text-[10px] font-bold text-white block group-hover:text-[#00d2ff] transition-colors">{ev.t}</span>
                <span className="text-[8px] font-mono text-[#3b82f6]/70">{ev.time}</span>
              </div>
            ))}
          </div>
        </SciFiPanel>
      </DraggablePanel>

      <DraggablePanel id="weather" defaultStyle={{ top: '490px', left: 'calc(100vw - 280px)', width: '260px', height: '100px' }}>
        <SciFiPanel title="Weather" className="h-full">
          <div className="flex justify-between items-center cursor-pointer hover:bg-white/5 p-1 rounded transition-colors h-full" onClick={() => handleDockClick('Weather Station')}>
            <div>
              <span className="text-3xl font-display font-bold neon-cyan">34°C</span>
              <span className="block text-[9px] font-mono text-white/80 tracking-wider">CLEAR SKY</span>
            </div>
            <div className="text-right">
              <span className="text-2xl drop-shadow-[0_0_8px_rgba(255,200,0,0.6)]">☀️</span>
              <div className="flex gap-2 mt-1 text-[7px] font-mono text-[#3b82f6]/60">
                <div><span className="block">HUM</span><span className="text-white font-bold">25%</span></div>
                <div><span className="block">WIND</span><span className="text-white font-bold">12k</span></div>
                <div><span className="block">UV</span><span className="text-red-400 font-bold">6</span></div>
              </div>
            </div>
          </div>
        </SciFiPanel>
      </DraggablePanel>

      <DraggablePanel id="notifications" defaultStyle={{ top: '610px', left: 'calc(100vw - 280px)', width: '260px', height: 'calc(100vh - 750px)' }}>
        <SciFiPanel title="Notifications" className="h-full">
          <div className="flex flex-col gap-1.5 h-full overflow-auto">
            {[
              { t: 'System Update', d: 'Installed Successfully', time: '5m', dot: '#4ade80' },
              { t: 'Email from John', d: 'Project Files Attached', time: '15m', dot: '#3b82f6' },
              { t: 'New Message', d: 'From Emma', time: '30m', dot: '#8a2be2' },
            ].map((n, i) => (
              <div key={i} className="flex gap-2 items-start text-[9px] font-mono cursor-pointer hover:bg-white/10 p-1.5 rounded transition-colors group shrink-0" onClick={() => handleDockClick(n.t)}>
                <span className="w-1.5 h-1.5 rounded-full mt-1 shrink-0" style={{ background: n.dot, boxShadow: `0 0 6px ${n.dot}` }}></span>
                <div className="flex-1 min-w-0"><span className="text-white block font-bold truncate group-hover:text-[#00d2ff]">{n.t}</span><span className="text-[#3b82f6]/60 truncate block">{n.d}</span></div>
                <span className="text-[#3b82f6]/40 shrink-0">{n.time}</span>
              </div>
            ))}
            <span className="text-[8px] font-mono text-[#3b82f6]/50 text-right cursor-pointer hover:text-[#00d2ff] transition-colors font-bold tracking-widest mt-auto pt-1" onClick={() => addLog('> All notifications cleared.')}>CLEAR ALL</span>
          </div>
        </SciFiPanel>
      </DraggablePanel>

      {/* ═══ CENTER FLOATING PANELS ═══ */}
      <DraggablePanel id="networkMonitor" defaultStyle={{ top: 'calc(100vh - 290px)', left: '300px', width: '220px', height: '150px' }}>
        <SciFiPanel title="Network Monitor" className="h-full !bg-[rgba(0,0,0,0.95)] shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <NetworkMonitor />
        </SciFiPanel>
      </DraggablePanel>

      <DraggablePanel id="aiBrainMap" defaultStyle={{ top: 'calc(100vh - 290px)', left: 'calc(100vw - 520px)', width: '220px', height: '150px' }}>
        <SciFiPanel title="AI Brain Map" className="h-full !bg-[rgba(0,0,0,0.95)] shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <div className="flex flex-col h-full">
            <div className="flex-1 min-h-0"><AIBrainMap /></div>
            <div className="font-mono text-[9px] mt-1 pt-1 border-t border-[#0055ff]/15">
              <span className="text-[#3b82f6]/60 block">LEARNING RATE</span>
              <span className="neon-cyan text-base font-display font-bold">1.7x</span>
            </div>
          </div>
        </SciFiPanel>
      </DraggablePanel>

      {/* ── APP DOCK ── */}
      <DraggablePanel id="appDock" defaultStyle={{ top: 'calc(100vh - 210px)', left: 'calc(50vw - 175px)', width: '350px' }}>
        <div className={layoutEditMode ? 'pointer-events-none' : ''}>
           <AppDock onAppClick={handleDockClick} />
        </div>
      </DraggablePanel>

      {/* ═══ BOTTOM ROW ═══ */}
      <DraggablePanel id="securityGrid" defaultStyle={{ top: 'calc(100vh - 120px)', left: '20px', width: '260px', height: '100px' }}>
        <SciFiPanel title="Security Grid" className="h-full">
          <SecurityGrid />
        </SciFiPanel>
      </DraggablePanel>

      <DraggablePanel id="realTimeAnalytics" defaultStyle={{ top: 'calc(100vh - 120px)', left: '300px', width: 'calc(100vw - 600px)', height: '100px' }}>
        <SciFiPanel title="Real Time Analytics" className="h-full">
          <RealTimeAnalytics />
        </SciFiPanel>
      </DraggablePanel>

      <DraggablePanel id="systemPower" defaultStyle={{ top: 'calc(100vh - 120px)', left: 'calc(100vw - 280px)', width: '260px', height: '100px' }}>
        <SciFiPanel title="System Power" className="h-full">
          <div className="flex items-center justify-between h-full">
            <div className="flex flex-col items-center">
              <span className="text-[8px] font-mono text-[#3b82f6]/60 uppercase">Battery</span>
              <span className="text-2xl font-display font-bold neon-green drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]">100%</span>
              <span className="text-[7px] font-mono text-[#3b82f6]/40">FULLY CHARGED</span>
            </div>
            <div className="w-10 h-16 border-2 border-[#4ade80] rounded relative shadow-[0_0_10px_rgba(74,222,128,0.3)]">
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-4 h-1.5 bg-[#4ade80] rounded-t"></div>
              <div className="m-0.5 h-[calc(100%-4px)] bg-[#4ade80]/80 rounded-sm shadow-[0_0_8px_#4ade80]"></div>
            </div>
            <div className="flex flex-col items-end text-right">
              <span className="text-[8px] font-mono text-[#3b82f6]/60 uppercase">Power Plan</span>
              <span className="text-[11px] font-display font-bold neon-cyan tracking-wider">QUANTUM MAX</span>
              <div className="flex gap-[2px] mt-1.5 cursor-pointer hover:scale-105 transition-transform" onClick={() => addLog('> Power Plan Optimized.')}>
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="w-1.5 h-3 bg-[#00d2ff] rounded-[1px] shadow-[0_0_4px_#00d2ff]"></div>
                ))}
              </div>
            </div>
          </div>
        </SciFiPanel>
      </DraggablePanel>
    </div>
    )}
    </>
  );
}

export default App;
