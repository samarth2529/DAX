import React, { useEffect, useState } from 'react';

const AnalogClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours() % 12;
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const hourAngle = (hours + minutes / 60) * 30;
  const minuteAngle = (minutes + seconds / 60) * 6;
  const secondAngle = seconds * 6;

  return (
    <div className="w-full h-full flex items-center justify-center relative">
       {/* Glowing outer ring */}
       <div className="absolute inset-2 rounded-full border border-[#00d2ff]/30 shadow-[0_0_20px_rgba(0,210,255,0.2)]"></div>
       
       {/* Tick marks */}
       {[...Array(12)].map((_, i) => (
          <div 
             key={i} 
             className="absolute w-full h-full"
             style={{ transform: `rotate(${i * 30}deg)` }}
          >
             <div className="mx-auto w-[2px] h-3 bg-[#00d2ff]/60 mt-4 rounded"></div>
          </div>
       ))}

       {/* Hour Hand */}
       <div 
          className="absolute w-1 h-12 bg-[#0055ff] rounded-full origin-bottom shadow-[0_0_8px_#0055ff]"
          style={{ transform: `rotate(${hourAngle}deg) translateY(-50%)`, top: '50%', marginTop: '-24px' }}
       ></div>
       
       {/* Minute Hand */}
       <div 
          className="absolute w-[2px] h-16 bg-[#00d2ff] rounded-full origin-bottom shadow-[0_0_8px_#00d2ff]"
          style={{ transform: `rotate(${minuteAngle}deg) translateY(-50%)`, top: '50%', marginTop: '-32px' }}
       ></div>
       
       {/* Second Hand */}
       <div 
          className="absolute w-[1px] h-20 bg-white rounded-full origin-bottom drop-shadow-[0_0_5px_#ffffff]"
          style={{ transform: `rotate(${secondAngle}deg) translateY(-50%)`, top: '50%', marginTop: '-40px' }}
       ></div>
       
       {/* Center Dot */}
       <div className="absolute w-3 h-3 rounded-full bg-white shadow-[0_0_10px_#ffffff] z-10"></div>
       
       {/* Digital Time Overlay */}
       <div className="absolute bottom-4 flex flex-col items-center">
          <span className="text-white font-bold font-mono tracking-widest text-sm drop-shadow-[0_0_5px_#ffffff]">
             {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
       </div>
    </div>
  );
};

export default AnalogClock;
