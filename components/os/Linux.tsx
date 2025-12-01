import React from 'react';
import { OSType } from '../../types';
import Terminal from '../Terminal';
import { Activity, Terminal as TermIcon, Globe, Folder, Grid } from 'lucide-react';

const Linux: React.FC = () => {
  return (
    <div className="w-full h-full relative overflow-hidden bg-[#2c001e] select-none font-ubuntu">
      {/* Background with simple gradient for Ubuntu vibes */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#E95420] to-[#772953] opacity-50"></div>
      
      {/* Top Bar */}
      <div className="relative z-50 h-7 bg-[#1c1c1c] text-gray-300 flex items-center justify-between px-3 text-sm shadow-md">
        <div className="flex items-center gap-4">
          <span className="font-bold text-white cursor-pointer hover:bg-white/10 px-2 py-0.5 rounded">Activities</span>
          <span className="cursor-pointer hover:text-white">Terminal</span>
        </div>
        <div>
           {new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
        </div>
        <div className="flex items-center gap-3">
           <span className="text-xs">en</span>
           <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-white"></div>
        </div>
      </div>

      {/* Dock (Left Side) */}
      <div className="absolute left-0 top-7 bottom-0 w-16 bg-[#1c1c1c]/90 flex flex-col items-center py-2 gap-4 z-40">
         <div className="w-10 h-10 rounded bg-white/10 flex items-center justify-center text-gray-300 hover:bg-white/20 cursor-pointer transition">
             <Grid className="w-6 h-6" />
         </div>
         <div className="w-1 p-0.5 bg-gray-600 rounded-full w-8"></div>
         <div className="w-10 h-10 rounded bg-orange-600 flex items-center justify-center text-white shadow-lg relative cursor-pointer">
             <Folder className="w-6 h-6" />
             <div className="absolute left-[-2px] top-1/2 -translate-y-1/2 w-1 h-1 bg-orange-500 rounded-full"></div>
         </div>
         <div className="w-10 h-10 rounded bg-gray-800 flex items-center justify-center text-white cursor-pointer hover:bg-gray-700 relative">
             <Globe className="w-6 h-6" />
         </div>
         <div className="w-10 h-10 rounded bg-[#300a24] border border-gray-600 flex items-center justify-center text-white cursor-pointer relative">
             <TermIcon className="w-6 h-6" />
             <div className="absolute left-[-4px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
         </div>
      </div>

      {/* Terminal Window (Tiling usually, but floating here for ease) */}
      <div className="absolute top-16 left-24 right-10 bottom-10 bg-[#300a24]/95 rounded-t-lg shadow-2xl flex flex-col overflow-hidden border border-gray-700/50">
        <div className="h-9 bg-[#2b2b2b] flex items-center justify-between px-4">
           <span className="text-gray-300 text-sm font-medium">user@ubuntu: ~</span>
           <div className="flex gap-3">
             <div className="w-4 h-4 rounded-full bg-gray-600 hover:bg-gray-500 flex items-center justify-center text-[10px] text-white cursor-pointer">_</div>
             <div className="w-4 h-4 rounded-full bg-gray-600 hover:bg-gray-500 flex items-center justify-center text-[10px] text-white cursor-pointer">□</div>
             <div className="w-4 h-4 rounded-full bg-orange-700 hover:bg-orange-600 flex items-center justify-center text-[10px] text-white cursor-pointer">×</div>
           </div>
        </div>
        <Terminal os={OSType.LINUX} prompt="user@ubuntu:~$ " className="bg-[#300a24] text-white" />
      </div>
    </div>
  );
};

export default Linux;