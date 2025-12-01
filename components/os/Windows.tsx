import React, { useState } from 'react';
import { OSType } from '../../types';
import Terminal from '../Terminal';
import { X, Minus, Square, Search, Wifi, Volume2, Battery, AppWindow } from 'lucide-react';

const Windows: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(true);

  return (
    <div className="w-full h-full relative overflow-hidden bg-[url('https://picsum.photos/1920/1080?random=1')] bg-cover bg-center select-none">
      {/* Desktop Icons */}
      <div className="absolute top-4 left-4 grid gap-6">
        <div className="flex flex-col items-center gap-1 group cursor-pointer" onClick={() => setIsTerminalOpen(true)}>
          <div className="w-12 h-12 bg-blue-600 rounded flex items-center justify-center shadow-lg group-hover:bg-blue-500 transition">
             <AppWindow className="text-white w-8 h-8" />
          </div>
          <span className="text-white text-xs drop-shadow-md">PowerShell</span>
        </div>
        <div className="flex flex-col items-center gap-1 group cursor-pointer">
          <div className="w-12 h-12 bg-yellow-100 rounded flex items-center justify-center shadow-lg">
             <div className="w-8 h-8 bg-yellow-400 rounded-sm"></div>
          </div>
          <span className="text-white text-xs drop-shadow-md">Explorer</span>
        </div>
      </div>

      {/* Window */}
      {isTerminalOpen && (
        <div className="absolute top-20 left-1/4 w-[600px] h-[400px] bg-[#1f1f1f] rounded-lg shadow-2xl flex flex-col border border-gray-700 animate-in fade-in zoom-in-95 duration-200">
          <div className="h-10 bg-[#2d2d2d] flex items-center justify-between px-4 rounded-t-lg select-none">
            <span className="text-white text-xs">Administrator: Windows PowerShell</span>
            <div className="flex gap-4 text-gray-400">
              <Minus className="w-4 h-4 hover:text-white cursor-pointer" />
              <Square className="w-3 h-3 hover:text-white cursor-pointer" />
              <X className="w-4 h-4 hover:text-red-500 cursor-pointer" onClick={() => setIsTerminalOpen(false)} />
            </div>
          </div>
          <Terminal os={OSType.WINDOWS} prompt="PS C:\Users\Admin> " className="rounded-b-lg" />
        </div>
      )}

      {/* Start Menu */}
      {isMenuOpen && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-[600px] h-[550px] bg-[#202020]/95 backdrop-blur-xl rounded-t-lg border border-gray-700 shadow-2xl p-6 flex flex-col animate-in slide-in-from-bottom-10 duration-200 z-50">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
            <input type="text" placeholder="Type here to search" className="w-full bg-[#1A1A1A] border-b border-gray-600 text-white pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors rounded-t" />
          </div>
          <div className="text-white text-sm font-semibold mb-4">Pinned</div>
          <div className="grid grid-cols-6 gap-4">
             {[...Array(12)].map((_, i) => (
               <div key={i} className="flex flex-col items-center gap-2 hover:bg-white/5 p-2 rounded transition cursor-pointer">
                 <div className={`w-10 h-10 rounded ${['bg-blue-500', 'bg-green-500', 'bg-red-500', 'bg-purple-500'][i % 4]}`}></div>
                 <span className="text-[10px] text-gray-300">App {i + 1}</span>
               </div>
             ))}
          </div>
          <div className="mt-auto pt-6 border-t border-gray-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">AD</div>
               <span className="text-white text-sm">Admin</span>
            </div>
            <div className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded cursor-pointer">
              <div className="w-4 h-4 rounded-full border-2 border-white/80 border-t-transparent animate-none"></div> 
              {/* Power icon simplified */}
              <div className="w-3 h-3 border border-white rounded-full"></div>
            </div>
          </div>
        </div>
      )}

      {/* Taskbar */}
      <div className="absolute bottom-0 w-full h-12 bg-[#202020]/85 backdrop-blur-md flex items-center justify-center border-t border-white/10 px-4 z-40">
        <div className="flex items-center gap-2 h-full">
           <button 
             onClick={() => setIsMenuOpen(!isMenuOpen)}
             className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded transition-colors"
           >
             <svg className="w-6 h-6 text-blue-400" viewBox="0 0 24 24" fill="currentColor">
               <path d="M4 4h7v7H4V4zm8 0h8v7h-8V4zM4 12h7v8H4v-8zm8 0h8v8h-8v-8z"/>
             </svg>
           </button>
           <div className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded transition-colors cursor-pointer">
              <Search className="w-5 h-5 text-gray-300" />
           </div>
           <div className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded transition-colors cursor-pointer bg-white/5 border-b-2 border-blue-400">
             <AppWindow className="w-5 h-5 text-blue-300" />
           </div>
           <div className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded transition-colors cursor-pointer">
             <div className="w-6 h-6 bg-yellow-100 rounded-sm overflow-hidden border border-yellow-500">
               <div className="h-1 bg-yellow-500 w-full"></div>
             </div>
           </div>
        </div>
        
        {/* System Tray */}
        <div className="absolute right-0 top-0 h-full flex items-center gap-4 px-4">
          <div className="flex items-center gap-2 hover:bg-white/10 p-2 rounded transition cursor-pointer">
             <Wifi className="w-4 h-4 text-white" />
             <Volume2 className="w-4 h-4 text-white" />
             <Battery className="w-4 h-4 text-white" />
          </div>
          <div className="flex flex-col items-end justify-center text-white text-[10px] leading-tight hover:bg-white/10 p-2 rounded transition cursor-pointer h-full">
             <span>{new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
             <span>{new Date().toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Windows;