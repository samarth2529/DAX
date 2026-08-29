import React, { useEffect, useState } from 'react';
import { ResponsiveGridLayout } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

import useDaxStore from './store/useDaxStore';
import LoginScreen from './components/LoginScreen';
import BootSequence from './components/widgets/BootSequence';
import SciFiPanel from './components/layout/SciFiPanel';
import AmbientBackground from './components/widgets/AmbientBackground';
import SystemStatus from './components/widgets/SystemStatus';
import VoiceMatrix from './components/widgets/VoiceMatrix';
import NetworkMonitor from './components/widgets/NetworkMonitor';
import RealTimeAnalytics from './components/widgets/RealTimeAnalytics';
import SecurityGrid from './components/widgets/SecurityGrid';
import TerminalWidget from './components/widgets/TerminalWidget';
import AppDock from './components/widgets/AppDock';
import QuantumCore from './components/widgets/QuantumCore';
import HolographicEarth from './components/widgets/HolographicEarth';
import Calendar from './components/widgets/Calendar';
import AIBrainMap from './components/widgets/AIBrainMap';
import NeuralNetwork from './components/widgets/NeuralNetwork';
import './App.css';

// Inline System Power Component
const SystemPower = () => (
  <div className="flex justify-between items-center h-full w-full px-2 font-mono select-none">
    <div className="flex flex-col items-center">
      <span className="text-[7px] text-[#3b82f6]/60 uppercase tracking-[0.1em]">BATTERY</span>
      <span className="text-xl font-bold neon-cyan mt-1 font-display">100%</span>
      <span className="text-[6px] text-white/50 mt-1">FULLY CHARGED</span>
    </div>
    <div className="flex-1 flex justify-center">
      <svg className="w-9 h-9 text-green-400 drop-shadow-[0_0_5px_rgba(74,222,128,0.8)]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17 6h-2V4a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1h10a1 1 0 001-1v-2h2a2 2 0 002-2V8a2 2 0 00-2-2zm-2 10H5V6h10v10z"/>
        <path d="M7 10h6v4H7z" className="text-green-400"/>
      </svg>
    </div>
    <div className="flex flex-col items-end">
      <span className="text-[7px] text-[#3b82f6]/60 uppercase tracking-[0.1em]">POWER PLAN</span>
      <span className="text-xs font-bold text-green-400 mt-1 tracking-widest font-display drop-shadow-[0_0_5px_rgba(74,222,128,0.8)]">QUANTUM MAX</span>
      <div className="flex gap-1 mt-1">
        {[...Array(10)].map((_, i) => (
           <div key={i} className="w-1.5 h-2.5 bg-green-400 rounded-[1px] shadow-[0_0_4px_rgba(74,222,128,0.8)]"></div>
        ))}
      </div>
    </div>
  </div>
);

// Initial Default Grid Layout Coordinates
const defaultLayouts = {
  lg: [
    { i: 'systemStatus', x: 0, y: 0, w: 3, h: 4, minW: 2, minH: 2 },
    { i: 'neuralNetwork', x: 0, y: 4, w: 3, h: 3, minW: 2, minH: 2 },
    { i: 'voiceMatrix', x: 0, y: 7, w: 3, h: 4, minW: 2, minH: 2 },
    { i: 'commandTerminal', x: 0, y: 11, w: 3, h: 4, minW: 2, minH: 2 },

    { i: 'quantumCore', x: 3, y: 0, w: 6, h: 11, minW: 4, minH: 4 },
    { i: 'networkMonitor', x: 3, y: 4, w: 3, h: 3, minW: 2, minH: 2 },
    { i: 'aiBrainMap', x: 6, y: 4, w: 3, h: 3, minW: 2, minH: 2 },

    { i: 'holographicEarth', x: 9, y: 0, w: 3, h: 5, minW: 2, minH: 2 },
    { i: 'digitalClock', x: 9, y: 5, w: 3, h: 2, minW: 2, minH: 1 },
    { i: 'calendar', x: 9, y: 7, w: 3, h: 6, minW: 2, minH: 2 },

    { i: 'securityGrid', x: 0, y: 15, w: 3, h: 3, minW: 2, minH: 1 },
    { i: 'realTimeAnalytics', x: 3, y: 15, w: 6, h: 3, minW: 3, minH: 1 },
    { i: 'systemPower', x: 9, y: 15, w: 3, h: 3, minW: 2, minH: 1 },
  ]
};

function App() {
  const { 
    connectBackend, socket, daxStatus, 
    isLayoutUnlocked, toggleLayoutLock,
    customLayout, updateCustomLayout,
    hiddenWidgets, deleteWidget, restoreWidget,
    saveLayout, resetLayout, layoutSavedToast
  } = useDaxStore();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isBooting, setIsBooting] = useState(false);
  const [time, setTime] = useState(new Date());
  const [showRestoreMenu, setShowRestoreMenu] = useState(false);

  useEffect(() => {
    if (!socket) connectBackend();
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, [socket, connectBackend]);

  if (!isAuthenticated && !isBooting) return <LoginScreen onLogin={() => setIsBooting(true)} />;
  if (isBooting) return <BootSequence onComplete={() => { setIsBooting(false); setIsAuthenticated(true); }} />;

  const currentLayouts = customLayout ? { lg: customLayout } : defaultLayouts;

  const handleLayoutChange = (currentLayout, allLayouts) => {
    if (isLayoutUnlocked) {
      updateCustomLayout(currentLayout);
    }
  };

  return (
    <>
      <AmbientBackground />

      {/* Save Layout Toast Notification Banner */}
      {layoutSavedToast && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 bg-[#030712] border-2 border-green-400 px-4 py-2 rounded-lg shadow-[0_0_25px_rgba(74,222,128,0.8)] flex items-center gap-3 animate-bounce">
          <div className="w-3 h-3 rounded-full bg-green-400 animate-ping"></div>
          <span className="text-xs font-bold font-mono tracking-widest text-green-300 uppercase">
            ⚡ DAX GRID LAYOUT SUCCESSFULLY SAVED TO STORAGE
          </span>
        </div>
      )}

      <div className="fixed inset-0 overflow-hidden flex flex-col p-3 gap-2 theme-shift text-[#00d2ff] font-mono pointer-events-none z-10 select-none">
        
        {/* Top Header */}
        <div className={`flex justify-between items-center pointer-events-auto shrink-0 h-10 border-b transition-colors pb-1 ${isLayoutUnlocked ? 'border-amber-400/80 bg-amber-400/10 px-2 rounded shadow-[0_0_15px_rgba(245,158,11,0.2)]' : 'border-[#0055ff]/30'}`}>
           {/* Left Logo */}
           <div className="flex flex-col">
              <span className="text-xl font-black tracking-widest neon-cyan font-display">DAX</span>
              <span className="text-[6px] tracking-[0.3em] text-[#3b82f6]/80 uppercase">SYSTEM INTELLIGENCE INTERFACE</span>
           </div>

           {/* Center Clock & Nav */}
           <div className="flex flex-col items-center">
              <span className="text-lg font-bold tracking-widest text-white drop-shadow-[0_0_5px_white]">
                 {time.toLocaleTimeString('en-US', { hour12: false })}
              </span>
              <span className="text-[7px] tracking-[0.2em] text-[#3b82f6]/80 uppercase mt-0.5">
                 {time.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
              
              {/* Micro Nav Icons */}
              <div className="flex gap-3 mt-1">
                 {['CORE', 'SYSTEM', 'NETWORK', 'AI', 'DATA', 'VISION', 'TOOLS', 'SETTINGS'].map((item, i) => (
                    <div key={item} className="flex flex-col items-center gap-0.5 cursor-pointer group">
                       <div className="w-1.5 h-1.5 rounded-full border border-[#00d2ff]/50 group-hover:bg-[#00d2ff] group-hover:shadow-[0_0_8px_#00d2ff] transition-all"></div>
                       <span className="text-[5px] tracking-widest text-[#3b82f6]/50 group-hover:text-[#00d2ff] uppercase">{item}</span>
                    </div>
                 ))}
              </div>
           </div>

           {/* Right Profile & Layout Lock Controls */}
           <div className="flex items-center gap-3">
              {/* Move & Resize Layout Toggle */}
              <button
                type="button"
                onClick={toggleLayoutLock}
                className={`text-[8px] font-bold font-mono tracking-widest px-2.5 py-1 rounded transition-all border ${
                  isLayoutUnlocked
                    ? 'bg-amber-400 text-black border-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.8)] animate-pulse'
                    : 'bg-[#0055ff]/20 text-[#00d2ff] border-[#00d2ff]/40 hover:bg-[#00d2ff]/20'
                }`}
              >
                {isLayoutUnlocked ? '🔓 UNLOCKED: MOVE & RESIZE' : '🔒 LOCK LAYOUT'}
              </button>

              {isLayoutUnlocked && (
                <>
                  {/* Restore Hidden Widgets Dropdown */}
                  {hiddenWidgets.length > 0 && (
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setShowRestoreMenu(!showRestoreMenu)}
                        className="text-[8px] font-bold font-mono tracking-widest bg-cyan-500/20 text-[#00d2ff] px-2.5 py-1 rounded border border-[#00d2ff]/60 hover:bg-[#00d2ff]/30 transition-all shadow-[0_0_8px_rgba(0,210,255,0.4)]"
                      >
                        + RESTORE ({hiddenWidgets.length})
                      </button>

                      {showRestoreMenu && (
                        <div className="absolute right-0 top-7 bg-[#030712] border border-[#00d2ff]/80 p-2 rounded shadow-2xl z-50 flex flex-col gap-1 w-44">
                          <span className="text-[7px] text-[#00d2ff]/60 uppercase tracking-widest border-b border-[#00d2ff]/20 pb-1 mb-1">
                            RESTORE REMOVED WIDGET
                          </span>
                          {hiddenWidgets.map(id => (
                            <button
                              key={id}
                              type="button"
                              onClick={() => {
                                restoreWidget(id);
                                if (hiddenWidgets.length === 1) setShowRestoreMenu(false);
                              }}
                              className="text-[9px] font-mono text-left tracking-wider text-amber-300 hover:text-white hover:bg-amber-400/20 px-1.5 py-1 rounded uppercase flex items-center justify-between"
                            >
                              <span>{id}</span>
                              <span className="text-green-400 text-[10px]">+</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={saveLayout}
                    className="text-[8px] font-bold font-mono tracking-widest bg-green-500 text-black px-2.5 py-1 rounded border border-green-400 hover:bg-green-400 transition-all shadow-[0_0_10px_rgba(74,222,128,0.6)]"
                    title="Save Layout Positions to Storage"
                  >
                    💾 SAVE LAYOUT
                  </button>
                  <button
                    type="button"
                    onClick={resetLayout}
                    className="text-[7px] font-mono tracking-widest text-red-400 hover:text-white px-2 py-1 border border-red-400/40 rounded hover:bg-red-500/20"
                    title="Reset Layout to Default"
                  >
                    RESET
                  </button>
                </>
              )}

              {/* User Profile */}
              <span className="text-[9px] tracking-widest font-bold text-[#00d2ff]">SAMARTH</span>

              <div className="w-7 h-7 rounded-full border border-[#00d2ff]/50 flex items-center justify-center bg-[#0055ff]/20">
                 <svg className="w-3.5 h-3.5 text-[#00d2ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              </div>
           </div>
        </div>

        {/* Dynamic 2D Drag-and-Drop & Resizable Grid Layout */}
        <div className="flex-1 min-h-0 pointer-events-auto overflow-y-auto custom-scrollbar">
          <ResponsiveGridLayout
            className="layout"
            layouts={currentLayouts}
            breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
            cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
            rowHeight={42}
            isDraggable={isLayoutUnlocked}
            isResizable={isLayoutUnlocked}
            draggableHandle=".drag-handle"
            onLayoutChange={handleLayoutChange}
            margin={[10, 10]}
          >
            {!hiddenWidgets.includes('systemStatus') && (
              <div key="systemStatus">
                <SciFiPanel widgetId="systemStatus" title="SYSTEM STATUS"><SystemStatus /></SciFiPanel>
              </div>
            )}
            {!hiddenWidgets.includes('neuralNetwork') && (
              <div key="neuralNetwork">
                <SciFiPanel widgetId="neuralNetwork" title="NEURAL NETWORK"><NeuralNetwork /></SciFiPanel>
              </div>
            )}
            {!hiddenWidgets.includes('voiceMatrix') && (
              <div key="voiceMatrix">
                <SciFiPanel widgetId="voiceMatrix" title="VOICE MATRIX"><VoiceMatrix /></SciFiPanel>
              </div>
            )}
            {!hiddenWidgets.includes('commandTerminal') && (
              <div key="commandTerminal">
                <SciFiPanel widgetId="commandTerminal" title="COMMAND TERMINAL"><TerminalWidget /></SciFiPanel>
              </div>
            )}

            {!hiddenWidgets.includes('quantumCore') && (
              <div key="quantumCore" className="relative rounded-lg border border-[#0055ff]/10 bg-[radial-gradient(ellipse_at_center,rgba(0,85,255,0.05)_0%,transparent_70%)] overflow-hidden">
                <div className="absolute top-2 w-full flex flex-col items-center z-20 pointer-events-none">
                  <span className="text-xl font-black tracking-[0.3em] neon-cyan font-display">DAX</span>
                  <span className="text-[7px] tracking-[0.4em] text-[#3b82f6] uppercase mt-0.5">Quantum Core</span>
                </div>
                {isLayoutUnlocked && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteWidget('quantumCore');
                    }}
                    onMouseDown={(e) => e.stopPropagation()}
                    className="absolute top-1.5 right-1.5 z-50 pointer-events-auto bg-red-600 hover:bg-red-500 text-white font-mono text-[9px] font-black px-2 py-0.5 rounded border-2 border-red-300 shadow-[0_0_12px_rgba(239,68,68,1)] flex items-center gap-1 hover:scale-110 transition-all cursor-pointer"
                    title="Delete / Remove Widget"
                  >
                    <span>✕</span>
                    <span>DELETE</span>
                  </button>
                )}
                <div className="absolute inset-0 flex items-center justify-center z-0">
                  <QuantumCore status={daxStatus} />
                </div>
              </div>
            )}

            {!hiddenWidgets.includes('networkMonitor') && (
              <div key="networkMonitor">
                <SciFiPanel widgetId="networkMonitor" title="NETWORK MONITOR"><NetworkMonitor /></SciFiPanel>
              </div>
            )}

            {!hiddenWidgets.includes('aiBrainMap') && (
              <div key="aiBrainMap">
                <SciFiPanel widgetId="aiBrainMap" title="AI BRAIN MAP"><AIBrainMap /></SciFiPanel>
              </div>
            )}

            {!hiddenWidgets.includes('holographicEarth') && (
              <div key="holographicEarth">
                <SciFiPanel widgetId="holographicEarth" title="" noBorder={true}><HolographicEarth /></SciFiPanel>
              </div>
            )}

            {!hiddenWidgets.includes('digitalClock') && (
              <div key="digitalClock" className="relative">
                {isLayoutUnlocked && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteWidget('digitalClock');
                    }}
                    onMouseDown={(e) => e.stopPropagation()}
                    className="absolute top-1.5 right-1.5 z-50 pointer-events-auto bg-red-600 hover:bg-red-500 text-white font-mono text-[9px] font-black px-2 py-0.5 rounded border-2 border-red-300 shadow-[0_0_12px_rgba(239,68,68,1)] flex items-center gap-1 hover:scale-110 transition-all cursor-pointer"
                    title="Delete / Remove Widget"
                  >
                    <span>✕</span>
                    <span>DELETE</span>
                  </button>
                )}
                <div className="h-full glass-panel flex items-center justify-between px-3 font-mono relative overflow-hidden scanlines border border-[#0055ff]/30">
                  <div className="flex flex-col">
                    <span className="text-xl font-bold font-display text-white tracking-widest drop-shadow-[0_0_8px_white]">
                      {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
                    </span>
                    <span className="text-[6px] text-[#3b82f6]/70 uppercase tracking-[0.15em] mt-0.5">
                      {time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[7px] text-[#00d2ff] uppercase tracking-widest font-bold font-display">UTC+05:30</span>
                    <span className="text-[5px] text-green-400 uppercase mt-0.5 tracking-widest">● LIVE SYNC</span>
                  </div>
                </div>
              </div>
            )}

            {!hiddenWidgets.includes('calendar') && (
              <div key="calendar">
                <SciFiPanel widgetId="calendar" title="CALENDAR"><Calendar /></SciFiPanel>
              </div>
            )}

            {!hiddenWidgets.includes('securityGrid') && (
              <div key="securityGrid">
                <SciFiPanel widgetId="securityGrid" title="SECURITY GRID"><SecurityGrid /></SciFiPanel>
              </div>
            )}

            {!hiddenWidgets.includes('realTimeAnalytics') && (
              <div key="realTimeAnalytics">
                <SciFiPanel widgetId="realTimeAnalytics" title="REAL TIME ANALYTICS"><RealTimeAnalytics /></SciFiPanel>
              </div>
            )}

            {!hiddenWidgets.includes('systemPower') && (
              <div key="systemPower">
                <SciFiPanel widgetId="systemPower" title="SYSTEM POWER"><SystemPower /></SciFiPanel>
              </div>
            )}
          </ResponsiveGridLayout>
        </div>

      </div>
    </>
  );
}

export default App;
