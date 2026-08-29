import React from 'react';

const Calendar = () => {
  const events = [
    { title: 'Project SIX Review', time: '10:00 AM - 11:30 AM', color: '#00d2ff' },
    { title: 'AI Research Meeting', time: '01:00 PM - 02:00 PM', color: '#3b82f6' },
    { title: 'Client Presentation', time: '04:00 PM - 05:00 PM', color: '#00d2ff' },
  ];

  return (
    <div className="flex flex-col h-full w-full font-mono justify-between p-1 select-none">
      <span className="text-[8px] text-[#3b82f6]/70 uppercase tracking-[0.2em] font-bold mb-2 block">TODAY</span>
      
      <div className="flex flex-col gap-2 flex-1 justify-around">
        {events.map((evt, i) => (
          <div 
            key={i} 
            className="flex flex-col p-2 rounded bg-[#0055ff]/10 border border-[#0055ff]/30 hover:border-[#00d2ff]/60 transition-colors"
          >
            <span className="text-xs font-bold font-display text-white tracking-wide">{evt.title}</span>
            <span className="text-[9px] text-[#3b82f6] tracking-wider mt-0.5">{evt.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
