import React, { useState } from 'react';
import { OSType } from '../../types';
import Terminal from '../Terminal';
import { Search, Wifi, Battery, Command, Folder } from 'lucide-react';

const MacOS: React.FC = () => {
  const [activeWindow, setActiveWindow] = useState<string | null>('terminal');
  const [spotlightOpen, setSpotlightOpen] = useState(false);

  return (
    <div className="w-full h-full relative overflow-hidden bg-[url('https://picsum.photos/1920/1080?random=2')] bg-cover bg-center select-none font-sans">
      
      {/* Menu Bar */}
      <div className="h-8 bg-white/30 backdrop-blur-xl flex items-center justify-between px-4 text-white text-sm shadow-sm z-50">
        <div className="flex items-center gap-4">
          <span className="font-bold text-lg"></span>
          <span className="font-semibold cursor-pointer">Terminal</span>
          <span className="cursor-pointer hidden md:block">Edit</span>
          <span className="cursor-pointer hidden md:block">View</span>
          <span className="cursor-pointer hidden md:block">Window</span>
          <span className="cursor-pointer hidden md:block">Help</span>
        </div>
        <div className="flex items-center gap-4">
          <Search className="w-4 h-4 cursor-pointer" onClick={() => setSpotlightOpen(!spotlightOpen)} />
          <div className="flex items-center gap-1">
             <span className="text-xs">100%</span>
             <Battery className="w-4 h-4" />
          </div>
          <Wifi className="w-4 h-4" />
          <span>{new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
        </div>
      </div>

      {/* Spotlight */}
      {spotlightOpen && (
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] bg-gray-200/80 backdrop-blur-2xl rounded-xl shadow-2xl border border-white/20 p-2 animate-in fade-in zoom-in-95 duration-200 z-50">
           <div className="flex items-center gap-3 px-2">
             <Search className="w-6 h-6 text-gray-500" />
             <input type="text" placeholder="Spotlight Search" className="flex-1 bg-transparent border-none outline-none text-xl text-black py-2" autoFocus />
           </div>
        </div>
      )}

      {/* Window */}
      {activeWindow === 'terminal' && (
        <div className="absolute top-24 left-24 w-[700px] h-[450px] bg-[#1a1b1e]/95 rounded-xl shadow-2xl flex flex-col overflow-hidden border border-gray-700 animate-in fade-in zoom-in-95 duration-200">
          <div className="h-8 bg-[#25262b] flex items-center px-4 relative">
             <div className="flex gap-2 absolute left-4">
               <div className="w-3 h-3 rounded-full bg-[#ff5f56] hover:brightness-90 cursor-pointer" onClick={() => setActiveWindow(null)}></div>
               <div className="w-3 h-3 rounded-full bg-[#ffbd2e] hover:brightness-90 cursor-pointer"></div>
               <div className="w-3 h-3 rounded-full bg-[#27c93f] hover:brightness-90 cursor-pointer"></div>
             </div>
             <div className="w-full text-center text-gray-400 text-xs font-medium flex items-center justify-center gap-1">
                <Folder className="w-3 h-3" />
                <span>user — -zsh — 80x24</span>
             </div>
          </div>
          <Terminal os={OSType.MACOS} prompt="user@macbook ~ % " className="bg-[#1e1e1e]/95 text-white" />
        </div>
      )}

      {/* Dock */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-2xl px-4 py-2 rounded-2xl flex items-end gap-3 shadow-2xl border border-white/10 z-40 transition-all hover:scale-105 duration-300">
         {[
           { color: 'bg-blue-500', icon: 'Finder' },
           { color: 'bg-gray-800', icon: 'Terminal', action: () => setActiveWindow('terminal') },
           { color: 'bg-green-500', icon: 'Messages' },
           { color: 'bg-red-500', icon: 'Music' },
           { color: 'bg-yellow-500', icon: 'Notes' }
         ].map((app, i) => (
           <div 
             key={i} 
             onClick={app.action}
             className={`w-12 h-12 rounded-xl ${app.color} shadow-lg cursor-pointer hover:-translate-y-2 transition-transform duration-200 flex items-center justify-center text-white font-bold text-[10px] relative group`}
           >
             {app.icon[0]}
             <div className="absolute -top-10 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                {app.icon}
             </div>
             {activeWindow === 'terminal' && app.icon === 'Terminal' && (
               <div className="absolute -bottom-2 w-1 h-1 bg-white rounded-full"></div>
             )}
           </div>
         ))}
      </div>
    </div>
  );
};

export default MacOS;