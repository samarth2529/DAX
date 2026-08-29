import React, { useEffect, useState } from 'react';
import useDaxStore from '../../store/useDaxStore';

const VoiceMatrix = () => {
  const daxStatus = useDaxStore((state) => state.daxStatus);
  const [waveformHeights, setWaveformHeights] = useState(Array(50).fill(10));

  useEffect(() => {
    let interval;
    if (daxStatus === 'LISTENING' || daxStatus === 'SPEAKING') {
      interval = setInterval(() => {
        setWaveformHeights(Array(50).fill(0).map(() => 10 + Math.random() * 80));
      }, 80);
    } else if (daxStatus === 'THINKING') {
      let tick = 0;
      interval = setInterval(() => {
        tick += 0.2;
        setWaveformHeights(Array(50).fill(0).map((_, i) => 30 + Math.sin(tick + i * 0.2) * 20));
      }, 50);
    } else {
      // IDLE
      setWaveformHeights(Array(50).fill(0).map(() => 5 + Math.random() * 5));
    }
    return () => clearInterval(interval);
  }, [daxStatus]);

  let statusText = 'AWAITING WAKE WORD';
  let statusColor = 'text-[#3b82f6]';
  if (daxStatus === 'LISTENING') {
    statusText = 'LISTENING...';
    statusColor = 'neon-green';
  } else if (daxStatus === 'THINKING') {
    statusText = 'PROCESSING...';
    statusColor = 'neon-purple';
  } else if (daxStatus === 'SPEAKING') {
    statusText = 'TRANSMITTING...';
    statusColor = 'neon-cyan';
  }

  const [isMicActive, setIsMicActive] = useState(false);
  const sendCommand = useDaxStore((state) => state.sendCommand);
  const recognitionRef = React.useRef(null);

  // Initialize Always-On Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn("Speech API not supported.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsMicActive(true);
    };

    recognition.onresult = (event) => {
      const latestResult = event.results[event.results.length - 1];
      if (latestResult.isFinal) {
        let text = latestResult[0].transcript.trim().toLowerCase();
        
        const currentStatus = useDaxStore.getState().daxStatus;
        const { addLog, sendCommand } = useDaxStore.getState();

        // 1. If DAX is already actively listening for a command (e.g. mic clicked, or follow-up mode)
        if (currentStatus === 'LISTENING') {
            addLog(`> User (Voice): ${text}`);
            sendCommand(text);
            return;
        }

        // 2. Background listening: Check for Wake Word
        const wakeWordRegex = /^(hey dax|dax|wake up dax|wake up bags|wake up)/i;
        if (wakeWordRegex.test(text)) {
            const cmd = text.replace(wakeWordRegex, "").trim();
            if (cmd) {
                // Command in the same breath: "Hey DAX open youtube"
                addLog(`> User (Voice): ${cmd}`);
                sendCommand(cmd);
            } else {
                // Waking up to wait for command: "Hey DAX"
                addLog("> SYSTEM: Wake word detected. Listening for command...");
                useDaxStore.setState({ daxStatus: 'LISTENING' });
            }
        }
      }
    };

    recognition.onerror = (event) => {
      if (event.error === 'not-allowed') {
         console.error("Microphone blocked.");
      }
    };

    recognition.onend = () => {
      setIsMicActive(false);
      // Automatically restart to keep "Always-On" functionality alive
      try {
        recognition.start();
      } catch (e) {}
    };

    // Start listening!
    const initMic = async () => {
      try {
        // Force the browser permission popup on load, but safely check if it exists (fails on HTTP network IPs)
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            stream.getTracks().forEach(track => track.stop());
        }
        recognition.start();
      } catch (e) {
        console.error("Microphone permission denied by user or browser.", e);
        // Fallback attempt
        try { recognition.start(); } catch (e) {}
      }
    };
    
    initMic();
    
    recognitionRef.current = recognition;

    return () => {
      recognition.onend = null; // Prevent restart loop on unmount
      recognition.stop();
    };
  }, []);

  const handleMicClick = () => {
    const currentStatus = useDaxStore.getState().daxStatus;
    if (currentStatus !== 'LISTENING') {
      useDaxStore.setState({ daxStatus: 'LISTENING' });
      
      // Force start if browser blocked auto-start on load
      if (recognitionRef.current && !isMicActive) {
        try {
          recognitionRef.current.start();
        } catch (e) {}
      }
    } else {
      useDaxStore.setState({ daxStatus: 'IDLE' });
      // We can also stop it if they explicitly toggle it off
      if (recognitionRef.current) {
          try {
              recognitionRef.current.stop();
          } catch(e) {}
      }
    }
  };

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex justify-between items-center mb-3">
        <div className="flex flex-col">
          <span className="text-[8px] font-mono text-[#3b82f6]/70 uppercase tracking-[0.15em]">Status</span>
          <span className={`text-sm font-bold animate-pulse font-display ${statusColor}`}>
            {statusText}
          </span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[8px] font-mono text-[#3b82f6]/70 uppercase tracking-[0.15em]">Wake Word</span>
          <span className="text-sm font-bold text-white font-display tracking-widest">DAX</span>
        </div>
        <div className="relative">
          <div 
            onClick={handleMicClick}
            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center cursor-pointer transition-colors z-10 relative
              ${isMicActive 
                ? 'border-green-400 bg-green-400/20 shadow-[0_0_20px_rgba(74,222,128,0.5)] text-green-400' 
                : 'border-[#00d2ff]/50 bg-[#00d2ff]/10 shadow-[0_0_20px_rgba(0,210,255,0.3)] text-[#00d2ff] hover:bg-[#00d2ff]/30 hover:border-[#00d2ff] hover:shadow-[0_0_25px_rgba(0,210,255,0.6)]'
              }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </div>
          {daxStatus === 'LISTENING' && (
             <div className="absolute inset-0 rounded-full border border-green-400/80 animate-ping"></div>
          )}
        </div>
      </div>

      {/* Waveform */}
      <div className="flex-1 flex items-center justify-center gap-[2px] overflow-hidden">
        {waveformHeights.map((h, i) => (
          <div
            key={i}
            className="w-[2px] rounded-full bg-[#00d2ff] shadow-[0_0_4px_rgba(0,210,255,0.6)] transition-all duration-75"
            style={{
              height: `${h}%`,
              opacity: 0.5 + (h / 100) * 0.5,
            }}
          />
        ))}
      </div>
    </div>
  );
};
export default VoiceMatrix;
