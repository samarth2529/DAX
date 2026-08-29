import React, { useEffect, useRef } from 'react';
import { Terminal } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';
import useDaxStore from '../../store/useDaxStore';
import { GripHorizontal } from 'lucide-react';

const TerminalWidget = () => {
  const terminalRef = useRef(null);
  const xtermRef = useRef(null);
  const logs = useDaxStore((state) => state.terminalLogs);
  const addLog = useDaxStore((state) => state.addLog);
  const sendCommand = useDaxStore((state) => state.sendCommand);
  const inputBuffer = useRef('');
  
  // (Terminal initialization code is the same as before...)
  useEffect(() => {
    if (!terminalRef.current) return;
    const term = new Terminal({
      theme: { background: 'transparent', foreground: '#00d2ff', cursor: '#00d2ff' },
      fontFamily: 'monospace', fontSize: 12, cursorBlink: true, disableStdin: false,
    });
    
    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);
    term.open(terminalRef.current);
    fitAddon.fit();
    xtermRef.current = term;
    
    // Initial prompt will be drawn by the useEffect
    
    term.onData(data => {
      const code = data.charCodeAt(0);
      if (code === 13) {
        term.write('\r\n');
        const command = inputBuffer.current.trim();
        if (command) {
           const { sendCommand } = useDaxStore.getState();
           sendCommand(command);
           if (command.toLowerCase() === 'clear') {
              term.clear();
           }
        }
        inputBuffer.current = '';
      } else if (code === 127) {
        if (inputBuffer.current.length > 0) {
          term.write('\b \b');
          inputBuffer.current = inputBuffer.current.slice(0, -1);
        }
      } else {
        inputBuffer.current += data;
        term.write(data);
      }
    });
    
    const handleResize = () => {
      try { fitAddon.fit(); } catch (e) {}
    };
    // Observe the parent container for resize instead of just window
    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(terminalRef.current);
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();
      term.dispose();
    };
  }, []); 

  // Track the last rendered log index so we don't duplicate logs
  const lastRenderedLogIndex = useRef(-1);

  useEffect(() => {
    if (!xtermRef.current || logs.length === 0) return;
    const term = xtermRef.current;
    
    // Only print newly added logs since the last render
    const startIdx = Math.max(0, lastRenderedLogIndex.current + 1);
    for (let i = startIdx; i < logs.length; i++) {
       term.write('\r\x1b[K'); // clear the current "> " prompt
       term.writeln(logs[i]);
    }
    
    if (startIdx < logs.length) {
       term.write('> ' + inputBuffer.current); // redraw prompt
       lastRenderedLogIndex.current = logs.length - 1;
    }
  }, [logs]);

  return (
    <div className="glass-panel flex flex-col h-full w-full pointer-events-auto">
      <div className="flex justify-between items-center border-b border-dax-cyan/30 pb-2 mb-2">
        <h3 className="text-sm font-bold uppercase tracking-widest text-dax-cyan">System Terminal</h3>
        <GripHorizontal className="drag-handle w-5 h-5 text-dax-cyan/50 cursor-grab hover:text-dax-cyan active:cursor-grabbing" />
      </div>
      <div className="flex-1 overflow-hidden" ref={terminalRef}></div>
    </div>
  );
};

export default TerminalWidget;
