import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoginScreen = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [bootSequence, setBootSequence] = useState([]);
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const inputRef = useRef(null);

  const bootLogs = [
    "Initializing...",
    "Loading Neural Core...",
    "Loading Memory...",
    "Voice Engine Ready...",
    "Connecting Network...",
    "Loading Modules...",
    "Security Online...",
    "DAX your assistant",
    "Awaiting your command..."
  ];

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < bootLogs.length) {
        setBootSequence(prev => [...prev, bootLogs[index]]);
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowPasswordInput(true), 500);
      }
    }, 200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (showPasswordInput && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showPasswordInput]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === 'Samarth@2529') {
      setIsAuthenticated(true);
      setTimeout(() => {
        onLogin();
      }, 1500);
    } else {
      setError(true);
      setPassword('');
      setTimeout(() => setError(false), 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#020617] flex flex-col items-center justify-center font-mono overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,210,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,210,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,85,255,0.15)_0%,rgba(0,0,0,0.9)_70%)] pointer-events-none"></div>

      <AnimatePresence>
        {!isAuthenticated ? (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            transition={{ duration: 0.8 }}
            className="relative z-10 flex flex-col items-center max-w-2xl w-full"
          >
            {/* ASCII Art Logo */}
            <pre className="text-[#00d2ff] font-bold text-[10px] sm:text-xs md:text-sm leading-tight text-center drop-shadow-[0_0_15px_rgba(0,210,255,0.8)] mb-8">
{`██████╗  █████╗ ██╗  ██╗
██╔══██╗██╔══██╗╚██╗██╔╝
██║  ██║███████║ ╚███╔╝
██║  ██║██╔══██║ ██╔██╗
██████╔╝██║  ██║██╔╝ ██╗
╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝`}
            </pre>

            {/* Boot Sequence */}
            <div className="w-full max-w-md h-[180px] text-left text-xs text-[#3b82f6] leading-loose">
              {bootSequence.map((log, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }}
                >
                  <span className="text-[#00d2ff] mr-2">&gt;</span> {log}
                </motion.div>
              ))}
            </div>

            {/* Password Input */}
            {showPasswordInput && (
              <motion.form 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSubmit}
                className="mt-8 flex flex-col items-center w-full max-w-sm"
              >
                <div className="text-[10px] text-[#3b82f6]/70 uppercase tracking-widest mb-2 w-full text-left">
                  IDENTITY VERIFICATION REQUIRED
                </div>
                <div className={`relative w-full border-2 transition-all duration-300 ${error ? 'border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.5)]' : 'border-[#00d2ff]/40 shadow-[0_0_15px_rgba(0,210,255,0.2)] focus-within:border-[#00d2ff] focus-within:shadow-[0_0_25px_rgba(0,210,255,0.5)]'} bg-black/50 p-1`}>
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <svg className={`w-4 h-4 ${error ? 'text-red-500' : 'text-[#00d2ff]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  </div>
                  <input 
                    ref={inputRef}
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="ENTER AUTHORIZATION CODE"
                    className={`w-full bg-transparent outline-none pl-10 pr-4 py-3 text-sm tracking-[0.3em] font-bold ${error ? 'text-red-400 placeholder-red-500/50' : 'text-white placeholder-[#3b82f6]/30'}`}
                  />
                </div>
                {error && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-xs mt-3 tracking-widest font-bold animate-pulse">
                    ACCESS DENIED. INVALID CREDENTIALS.
                  </motion.div>
                )}
              </motion.form>
            )}
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="relative z-10 flex flex-col items-center"
          >
            <div className="w-24 h-24 border-4 border-[#4ade80] rounded-full flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(74,222,128,0.5)]">
              <svg className="w-12 h-12 text-[#4ade80]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </div>
            <div className="text-2xl font-display font-bold text-[#4ade80] tracking-[0.3em] drop-shadow-[0_0_10px_rgba(74,222,128,0.8)]">
              ACCESS GRANTED
            </div>
            <div className="text-[#4ade80]/70 mt-2 tracking-widest text-sm uppercase">
              Welcome back, Samarth
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LoginScreen;
