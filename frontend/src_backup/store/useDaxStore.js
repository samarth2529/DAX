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

      // Drag and Drop Layout State
      layoutEditMode: false,
      toggleEditMode: () => set((state) => ({ layoutEditMode: !state.layoutEditMode })),
      
      // Store X, Y offsets for each panel
      panelPositions: {
        systemStatus: { x: 0, y: 0 },
        neuralNetwork: { x: 0, y: 0 },
        voiceMatrix: { x: 0, y: 0 },
        commandTerminal: { x: 0, y: 0 },
        holographicEarth: { x: 0, y: 0 },
        calendar: { x: 0, y: 0 },
        weather: { x: 0, y: 0 },
        notifications: { x: 0, y: 0 },
        networkMonitor: { x: 0, y: 0 },
        aiBrainMap: { x: 0, y: 0 },
        securityGrid: { x: 0, y: 0 },
        realTimeAnalytics: { x: 0, y: 0 },
        systemPower: { x: 0, y: 0 },
        appDock: { x: 0, y: 0 },
      },
      updatePanelPosition: (panelId, pos) => set((state) => ({
        panelPositions: {
          ...state.panelPositions,
          [panelId]: pos
        }
      })),
      // Store Width/Height sizes for each panel
      panelSizes: {},
      updatePanelSize: (panelId, size) => set((state) => ({
        panelSizes: {
          ...state.panelSizes,
          [panelId]: size
        }
      })),

      resetLayout: () => set(() => ({
        panelPositions: {
          systemStatus: { x: 0, y: 0 },
          neuralNetwork: { x: 0, y: 0 },
          voiceMatrix: { x: 0, y: 0 },
          commandTerminal: { x: 0, y: 0 },
          holographicEarth: { x: 0, y: 0 },
          calendar: { x: 0, y: 0 },
          weather: { x: 0, y: 0 },
          notifications: { x: 0, y: 0 },
          networkMonitor: { x: 0, y: 0 },
          aiBrainMap: { x: 0, y: 0 },
          securityGrid: { x: 0, y: 0 },
          realTimeAnalytics: { x: 0, y: 0 },
          systemPower: { x: 0, y: 0 },
          appDock: { x: 0, y: 0 },
        },
        panelSizes: {}
      })),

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
      netDownHistory: generateArray(30, 2.0, 4.5),
      netUpHistory: generateArray(30, 0.5, 2.0),

      tickData: () => set((state) => {
        // Generate new values with some random walk
        const newCpu = Math.max(10, Math.min(90, state.cpuUsage + (Math.random() - 0.5) * 8));
        const newGpu = Math.max(20, Math.min(85, state.gpuUsage + (Math.random() - 0.5) * 6));
        const newRam = Math.max(40, Math.min(80, state.ramUsage + (Math.random() - 0.5) * 3));
        const newSsd = Math.max(65, Math.min(85, state.ssdUsage + (Math.random() - 0.5) * 1));
        const newDown = Math.max(1.0, Math.min(8.0, state.networkDown + (Math.random() - 0.5) * 1.5));
        const newUp = Math.max(0.2, Math.min(4.0, state.networkUp + (Math.random() - 0.5) * 0.8));

        return {
          cpuUsage: newCpu,
          gpuUsage: newGpu,
          ramUsage: newRam,
          ssdUsage: newSsd,
          networkDown: newDown,
          networkUp: newUp,
          cpuHistory: [...state.cpuHistory.slice(1), newCpu],
          gpuHistory: [...state.gpuHistory.slice(1), newGpu],
          ramHistory: [...state.ramHistory.slice(1), newRam],
          ssdHistory: [...state.ssdHistory.slice(1), newSsd],
          netDownHistory: [...state.netDownHistory.slice(1), newDown],
          netUpHistory: [...state.netUpHistory.slice(1), newUp],
        };
      })
    }),
    {
      name: 'dax-storage', // name of item in the storage (must be unique)
      partialize: (state) => ({ 
        panelPositions: state.panelPositions,
        panelSizes: state.panelSizes 
      }), // only persist positioning and sizing
    }
  )
);

export default useDaxStore;
