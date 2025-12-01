import React, { useState } from 'react';
import { OSType } from './types';
import Windows from './components/os/Windows';
import MacOS from './components/os/MacOS';
import Linux from './components/os/Linux';
import MobileOS from './components/os/MobileOS';
import { Monitor, Smartphone, Cpu, Power } from 'lucide-react';

const App: React.FC = () => {
  const [currentOS, setCurrentOS] = useState<OSType>(OSType.BOOT);

  const BootLoader = () => (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8 font-sans bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800 via-black to-black">
      <div className="mb-12 text-center animate-in fade-in duration-1000 slide-in-from-top-10">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 mb-2">OmniVerse OS</h1>
        <p className="text-gray-400">Select Operating System to Boot</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 w-full max-w-6xl">
        {[
          { id: OSType.WINDOWS, name: 'Windows 11', icon: <Monitor className="w-12 h-12 text-blue-500" />, desc: 'Productivity & Gaming', grad: 'hover:border-blue-500' },
          { id: OSType.MACOS, name: 'macOS Sequoia', icon: <Cpu className="w-12 h-12 text-gray-200" />, desc: 'Creative Professional', grad: 'hover:border-gray-200' },
          { id: OSType.LINUX, name: 'Ubuntu Linux', icon: <Monitor className="w-12 h-12 text-orange-500" />, desc: 'Development & Server', grad: 'hover:border-orange-500' },
          { id: OSType.IOS, name: 'iOS 18', icon: <Smartphone className="w-12 h-12 text-indigo-400" />, desc: 'Mobile Experience', grad: 'hover:border-indigo-400' },
          { id: OSType.ANDROID, name: 'Android 15', icon: <Smartphone className="w-12 h-12 text-green-500" />, desc: 'Open Mobile Eco', grad: 'hover:border-green-500' },
        ].map((os, i) => (
          <button
            key={os.id}
            onClick={() => setCurrentOS(os.id)}
            className={`group relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 flex flex-col items-center gap-4 transition-all duration-300 hover:scale-105 hover:bg-gray-800 ${os.grad} hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]`}
          >
            <div className="p-4 bg-gray-800/50 rounded-full group-hover:bg-gray-700 transition-colors">
              {os.icon}
            </div>
            <div className="text-center">
              <h3 className="font-bold text-lg">{os.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{os.desc}</p>
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-20 text-xs text-gray-600 font-mono">
        System Status: ONLINE | AI Core: ACTIVE | Ver: 1.0.0
      </div>
    </div>
  );

  const exitOS = () => setCurrentOS(OSType.BOOT);

  // Layout wrapper to handle "Exit" for desktop OSs
  const DesktopWrapper = ({ children }: React.PropsWithChildren<{}>) => (
    <div className="w-screen h-screen overflow-hidden relative">
      {children}
      <button 
        onClick={exitOS}
        className="fixed top-4 right-4 z-[100] w-8 h-8 bg-red-600/20 hover:bg-red-600 text-red-200 hover:text-white rounded-full flex items-center justify-center transition-all opacity-0 hover:opacity-100 group"
        title="Force Shutdown"
      >
        <Power className="w-4 h-4" />
      </button>
    </div>
  );

  switch (currentOS) {
    case OSType.WINDOWS:
      return <DesktopWrapper><Windows /></DesktopWrapper>;
    case OSType.MACOS:
      return <DesktopWrapper><MacOS /></DesktopWrapper>;
    case OSType.LINUX:
      return <DesktopWrapper><Linux /></DesktopWrapper>;
    case OSType.IOS:
      return <MobileOS type={OSType.IOS} onExit={exitOS} />;
    case OSType.ANDROID:
      return <MobileOS type={OSType.ANDROID} onExit={exitOS} />;
    default:
      return <BootLoader />;
  }
};

export default App;