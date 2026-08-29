import React from 'react';
import { GripHorizontal } from 'lucide-react';

const Calendar = () => {
  return (
    <div className="glass-panel p-4 flex flex-col gap-3 relative overflow-hidden h-full w-full">
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-dax-cyan"></div>
      
      <div className="flex justify-between items-center border-b border-dax-cyan/30 pb-2 mb-2">
        <h2 className="text-lg font-bold tracking-widest text-dax-cyan uppercase drop-shadow-[0_0_5px_rgba(0,255,255,0.8)]">Calendar</h2>
        <GripHorizontal className="drag-handle w-5 h-5 text-dax-cyan/50 cursor-grab hover:text-dax-cyan active:cursor-grabbing" />
      </div>
      
      <div className="flex flex-col gap-4 font-mono text-sm mt-2 flex-1 overflow-y-auto custom-scrollbar pr-2">
         <div className="border border-dax-cyan/20 p-3 rounded bg-dax-cyan/5 relative">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-dax-cyan rounded-l"></div>
            <div className="text-dax-cyan font-bold uppercase tracking-wider mb-2 ml-2">Today's Schedule</div>
            <ul className="text-gray-300 ml-2 space-y-2">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-dax-cyan animate-pulse"></span> 10:00 AM: System Diagnostics</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-dax-cyan/30"></span> 02:00 PM: Deep Learning Training</li>
            </ul>
         </div>
         <div className="border border-dax-cyan/20 p-3 rounded bg-dax-cyan/5 relative mt-auto">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-purple-500 rounded-l"></div>
            <div className="text-purple-400 font-bold uppercase tracking-wider mb-2 ml-2">Smart Reminders</div>
            <ul className="text-gray-300 ml-2 space-y-2">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span> Update security protocols</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span> Calibrate neural weights</li>
            </ul>
         </div>
      </div>
    </div>
  );
};
export default Calendar;
