import React, { useEffect, useRef } from 'react';
import { Terminal } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';
import useDaxStore from '../../store/useDaxStore';

const TerminalWidget = () => {
  const terminalRef = useRef(null);
  const xtermRef = useRef(null);
  const logs = useDaxStore((state) => state.terminalLogs);
  const inputBuffer = useRef('');
  
  useEffect(() => {
    if (!terminalRef.current) return;
    const term = new Terminal({
      theme: { background: 'transparent', foreground: '#00d2ff', cursor: '#00d2ff' },
      fontFamily: 'monospace', fontSize: 11, cursorBlink: true, disableStdin: false,
    });
    
    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);
    term.open(terminalRef.current);
    fitAddon.fit();
    xtermRef.current = term;
    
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
    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(terminalRef.current);
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();
      term.dispose();
    };
  }, []); 

  const lastRenderedLogIndex = useRef(-1);

  useEffect(() => {
    if (!xtermRef.current || logs.length === 0) return;
    const term = xtermRef.current;
    
    const startIdx = Math.max(0, lastRenderedLogIndex.current + 1);
    for (let i = startIdx; i < logs.length; i++) {
       term.write('\r\x1b[K'); 
       term.writeln(logs[i]);
    }
    
    if (startIdx < logs.length) {
       term.write('> ' + inputBuffer.current); 
       lastRenderedLogIndex.current = logs.length - 1;
    }
  }, [logs]);

  return (
    <div className="flex-1 h-full w-full overflow-hidden pointer-events-auto" ref={terminalRef}></div>
  );
};

export default TerminalWidget;
