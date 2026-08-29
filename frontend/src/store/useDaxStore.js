import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const generateArray = (len, min, max) => 
  Array.from({ length: len }, () => min + Math.random() * (max - min));

const useDaxStore = create(
  persist(
    (set, get) => ({
      terminalLogs: [
        '> Initializing DAX Core...',
        '> Loading Neural Network...',
        '> Synchronizing System Modules...',
        '> Connecting to Quantum Cloud...',
        '> Security Protocols: ACTIVE',
        '> All Systems: OPERATIONAL',
        '> ',
        '> Awaiting Command...',
        '> DAX > |'
      ],
      addLog: (log) => set((state) => ({ 
        terminalLogs: [...state.terminalLogs.slice(-20), log] 
      })),

      // Core State (no draggable layouts needed)

      // Live Data Streams
      cpuUsage: 12,
      ramUsage: 34,
      networkUp: 2.1,
      networkDown: 4.5,
      activeConnections: 128,
      daxStatus: 'IDLE', // IDLE, LISTENING, THINKING, SPEAKING
      commandHistory: [],

      // WebSocket Connection
      socket: null,
      isConnecting: false,
      connectBackend: () => {
        if (get().isConnecting || get().socket?.readyState === WebSocket.OPEN) return;
        set({ isConnecting: true });

        console.log('Attempting WebSocket connection...');
        const ws = new WebSocket('ws://127.0.0.1:8000/ws');
        
        ws.onopen = () => {
          console.log('Connected to DAX Python Backend');
          set({ isConnecting: false });
        };

        ws.onmessage = (event) => {
          const data = JSON.parse(event.data);
          
          if (data.type === 'STATUS_UPDATE') {
            set({ daxStatus: data.status });
          }
          
          if (data.type === 'TRANSCRIPT_UPDATE') {
            get().addLog(`> DAX: ${data.text}`);
          }
          
          if (data.type === 'SYSTEM_METRICS') {
            const m = data.data;
            set((state) => ({
              cpuUsage: m.cpuUsage,
              gpuUsage: m.gpuUsage,
              ramUsage: m.ramUsage,
              ssdUsage: m.ssdUsage,
              networkDown: m.networkDown,
              networkUp: m.networkUp,
              cpuHistory: [...state.cpuHistory.slice(1), m.cpuUsage],
              gpuHistory: [...state.gpuHistory.slice(1), m.gpuUsage],
              ramHistory: [...state.ramHistory.slice(1), m.ramUsage],
              ssdHistory: [...state.ssdHistory.slice(1), m.ssdUsage],
              netDownHistory: [...state.netDownHistory.slice(1), m.networkDown],
              netUpHistory: [...state.netUpHistory.slice(1), m.networkUp],
            }));
          }
        };

        ws.onclose = () => {
          console.log('Disconnected from backend. Retrying in 5s...');
          set({ socket: null, isConnecting: false });
          setTimeout(() => get().connectBackend(), 5000);
        };

        set({ socket: ws });
      },
      
      sendCommand: (cmd) => {
        const { socket, addLog } = get();
        console.log('sendCommand triggered with:', cmd, 'Socket state:', socket?.readyState);
        addLog(`> User: ${cmd}`);
        
        if (socket && socket.readyState === WebSocket.OPEN) {
          console.log('Socket open, sending payload');
          socket.send(JSON.stringify({ type: 'USER_COMMAND', text: cmd }));
        } else {
          console.error('Socket is not open!');
          addLog('> DAX: Error - Backend disconnected. Cannot process command.');
        }
      },
      
      gpuUsage: 41,
      ssdUsage: 72,
      
      cpuHistory: generateArray(30, 15, 35),
      gpuHistory: generateArray(30, 30, 50),
      ramHistory: generateArray(30, 55, 65),
      ssdHistory: generateArray(30, 70, 75),
      netUpHistory: generateArray(30, 0.5, 2.0),
      netDownHistory: generateArray(30, 1.0, 4.5),
      
      sysStats: {
        temperature: 42,
        ping: 12,
        vram: '8GB',
        tokensPerSec: 120,
        whisperStatus: 'Ready'
      },
      networkData: [{ value: 450 }],

      // Layout Move, Resize, Delete & Alignment State
      isLayoutUnlocked: false,
      toggleLayoutLock: () => set((state) => ({ isLayoutUnlocked: !state.isLayoutUnlocked })),
      
      customLayout: null,
      updateCustomLayout: (newLayout) => set({ customLayout: newLayout }),

      hiddenWidgets: [],
      deleteWidget: (id) => set((state) => ({
        hiddenWidgets: state.hiddenWidgets.includes(id) ? state.hiddenWidgets : [...state.hiddenWidgets, id]
      })),
      restoreWidget: (id) => set((state) => ({
        hiddenWidgets: state.hiddenWidgets.filter(w => w !== id)
      })),

      layoutSavedToast: false,
      saveLayout: () => {
        set({ isLayoutUnlocked: false, layoutSavedToast: true });
        setTimeout(() => set({ layoutSavedToast: false }), 3500);
      },

      resetLayout: () => set({ customLayout: null, hiddenWidgets: [] }),
    }),
    {
      name: 'dax-storage-v2', // name of item in the storage (must be unique)
      partialize: (state) => ({ 
        customLayout: state.customLayout,
        hiddenWidgets: state.hiddenWidgets,
      }),
    }
  )
);

export default useDaxStore;
