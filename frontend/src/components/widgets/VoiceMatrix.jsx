import React, { useEffect, useState, useRef } from 'react';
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
  const recognitionRef = useRef(null);
  const isRunningRef = useRef(false);

  // Always-On Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.error("[DAX] Web Speech API is NOT supported in this browser.");
      return;
    }

    console.log("[DAX] Web Speech API found. Setting up recognition...");

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      console.log("[DAX] 🎙️ Microphone is NOW ACTIVE and listening.");
      isRunningRef.current = true;
      setIsMicActive(true);
    };

    // Track which result index triggered the wake word so we skip it
    let wakeSegmentIndex = -1;

    recognition.onresult = (event) => {
      const currentStatus = useDaxStore.getState().daxStatus;
      const { addLog, sendCommand } = useDaxStore.getState();
      const wakeWords = ['hey dax', 'wake up dax', 'dax', 'dacks', 'dex', 'decks'];

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const text = result[0].transcript.trim();
        const isFinal = result.isFinal;
        const lowerText = text.toLowerCase();

        console.log(`[DAX] 🎧 [${isFinal ? 'FINAL' : 'interim'}] "${text}" | status: ${currentStatus} | segment: ${i}`);

        // --- LISTENING MODE ---
        if (currentStatus === 'LISTENING') {
          // Skip the segment that contained the wake word itself
          if (i === wakeSegmentIndex) {
            if (isFinal) {
              console.log(`[DAX] ⏭️ Skipping wake word segment ${i}`);
              wakeSegmentIndex = -1;
            }
            continue;
          }
          // Only send on final results (complete sentences)
          if (isFinal) {
            console.log(`[DAX] ✅ Sending command: "${text}"`);
            addLog(`> User (Voice): ${text}`);
            sendCommand(text);
          }
          return;
        }

        // --- IDLE MODE: detect wake word ---
        if (wakeSegmentIndex === -1) {
          let foundWake = null;
          for (const w of wakeWords) {
            if (lowerText.includes(w)) {
              foundWake = w;
              break;
            }
          }

          if (foundWake) {
            console.log(`[DAX] 🔔 Wake word "${foundWake}" detected in "${text}"`);
            wakeSegmentIndex = i; // Mark this segment to skip later

            if (isFinal) {
              // Check if there's a command after the wake word in the same breath
              const wakeIndex = lowerText.indexOf(foundWake);
              const cmd = text.substring(wakeIndex + foundWake.length).trim();
              if (cmd && cmd.length > 2) {
                console.log(`[DAX] ➡️ Command in same breath: "${cmd}"`);
                addLog(`> User (Voice): ${cmd}`);
                sendCommand(cmd);
                wakeSegmentIndex = -1;
              } else {
                addLog("> SYSTEM: Wake word detected. Listening...");
                useDaxStore.setState({ daxStatus: 'LISTENING' });
              }
            } else {
              // Interim hit — go to LISTENING instantly
              addLog("> SYSTEM: Wake word detected. Listening...");
              useDaxStore.setState({ daxStatus: 'LISTENING' });
            }
          }
        }
      }
    };

    recognition.onerror = (event) => {
      console.warn(`[DAX] ⚠️ Speech recognition error: ${event.error}`);
      isRunningRef.current = false;
      if (event.error === 'not-allowed') {
        console.error("[DAX] ❌ Microphone permission DENIED. Go to chrome://settings/content/microphone and allow this site.");
      }
    };

    recognition.onend = () => {
      console.log("[DAX] 🔄 Speech recognition ended. Restarting...");
      isRunningRef.current = false;
      setIsMicActive(false);
      setTimeout(() => {
        try {
          recognition.start();
        } catch (e) {
          console.warn("[DAX] Could not restart recognition:", e.message);
        }
      }, 300);
    };

    const startMic = async () => {
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          console.log("[DAX] Requesting microphone permission...");
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          stream.getTracks().forEach(track => track.stop());
          console.log("[DAX] ✅ Microphone permission GRANTED.");
        }
        recognition.start();
        console.log("[DAX] ✅ Speech recognition started successfully.");
      } catch (e) {
        console.error("[DAX] ❌ Failed to start mic:", e.message);
        setTimeout(() => {
          try { recognition.start(); } catch (e2) {
            console.error("[DAX] ❌ Retry also failed:", e2.message);
          }
        }, 1000);
      }
    };

    startMic();
    recognitionRef.current = recognition;

    // Heartbeat: check every 5 seconds if recognition died and restart it
    const heartbeat = setInterval(() => {
      if (!isRunningRef.current) {
        console.log("[DAX] 💓 Heartbeat: recognition not running. Restarting...");
        try { recognition.start(); } catch(e) {}
      }
    }, 5000);

    // Jumpstart on first user interaction (Chrome autoplay policy)
    const jumpstart = () => {
      if (!isRunningRef.current) {
        console.log("[DAX] 🖱️ User interacted. Jumpstarting mic...");
        try { recognition.start(); } catch(e) {}
      }
    };
    window.addEventListener('click', jumpstart, { once: true });
    window.addEventListener('keydown', jumpstart, { once: true });

    return () => {
      clearInterval(heartbeat);
      window.removeEventListener('click', jumpstart);
      window.removeEventListener('keydown', jumpstart);
      recognition.onend = null;
      recognition.stop();
    };
  }, []);

  const handleMicClick = () => {
    const currentStatus = useDaxStore.getState().daxStatus;
    if (currentStatus !== 'LISTENING') {
      useDaxStore.setState({ daxStatus: 'LISTENING' });
      if (recognitionRef.current && !isRunningRef.current) {
        try { recognitionRef.current.start(); } catch (e) {}
      }
    } else {
      useDaxStore.setState({ daxStatus: 'IDLE' });
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
      }
    }
  };

  const wakeWord = useDaxStore((state) => state.wakeWord) || 'DAX';
  const setWakeWord = useDaxStore((state) => state.setWakeWord);
  const isEditMode = useDaxStore((state) => state.isEditMode);
  const [isEditingWake, setIsEditingWake] = useState(false);
  const [tempWake, setTempWake] = useState(wakeWord);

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
          {isEditingWake ? (
            <input
              type="text"
              autoFocus
              value={tempWake}
              onChange={(e) => setTempWake(e.target.value)}
              onBlur={() => {
                if (tempWake.trim()) setWakeWord(tempWake.trim().toUpperCase());
                setIsEditingWake(false);
              }}
              className="bg-black text-xs font-bold text-amber-300 border border-amber-400 rounded px-1 w-16 text-center uppercase"
            />
          ) : (
            <span
              onClick={() => {
                if (isEditMode) {
                  setTempWake(wakeWord);
                  setIsEditingWake(true);
                }
              }}
              className={`text-sm font-bold font-display tracking-widest ${
                isEditMode ? 'text-amber-300 cursor-pointer underline decoration-dashed' : 'text-white'
              }`}
              title={isEditMode ? "Click to Edit Wake Word" : ""}
            >
              {wakeWord}
            </span>
          )}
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
