import React, { useState } from 'react';
import { OSType } from '../../types';
import { executeCommand } from '../../services/geminiService';
import { Wifi, Battery, Signal, ChevronLeft, Mic, Send, Camera, Phone, MessageSquare, Chrome, Mail, Music, Map } from 'lucide-react';

interface MobileOSProps {
  type: OSType.IOS | OSType.ANDROID;
  onExit: () => void;
}

const MobileOS: React.FC<MobileOSProps> = ({ type, onExit }) => {
  const [activeApp, setActiveApp] = useState<string | null>(null);
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    {role: 'ai', text: `Hi! I'm your ${type === OSType.IOS ? 'Siri' : 'Gemini'} assistant. How can I help?`}
  ]);
  const [inputText, setInputText] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const handleSend = async () => {
    if (!inputText.trim()) return;
    
    const userMsg = inputText;
    setMessages(prev => [...prev, {role: 'user', text: userMsg}]);
    setInputText('');
    setIsThinking(true);

    const history = messages.map(m => `${m.role}: ${m.text}`);
    const response = await executeCommand(type, userMsg, history);
    
    setMessages(prev => [...prev, {role: 'ai', text: response}]);
    setIsThinking(false);
  };

  const isIOS = type === OSType.IOS;

  return (
    <div className="w-full h-full bg-gray-900 flex items-center justify-center p-4">
      {/* Phone Frame */}
      <div className={`relative w-[360px] h-[750px] ${isIOS ? 'rounded-[50px]' : 'rounded-[30px]'} overflow-hidden shadow-2xl border-[8px] ${isIOS ? 'border-gray-800' : 'border-gray-900'} bg-black`}>
        
        {/* Dynamic Island / Notch / Camera */}
        <div className="absolute top-0 left-0 right-0 z-50 flex justify-center pt-2">
           {isIOS ? (
             <div className="w-28 h-8 bg-black rounded-full flex items-center justify-center gap-2 px-2 transition-all hover:w-48 duration-300 cursor-pointer">
                {isThinking && <div className="w-1 h-1 bg-green-500 rounded-full animate-ping"></div>}
             </div>
           ) : (
             <div className="w-4 h-4 bg-black rounded-full mt-1"></div>
           )}
        </div>

        {/* Status Bar */}
        <div className="absolute top-0 w-full h-12 flex items-center justify-between px-6 text-white text-xs z-40 pt-2 font-medium">
          <span>{new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
          <div className="flex gap-2">
             <Signal className="w-4 h-4" />
             <Wifi className="w-4 h-4" />
             <Battery className="w-4 h-4" />
          </div>
        </div>

        {/* Home Screen Wallpaper */}
        <div className={`w-full h-full absolute top-0 left-0 ${isIOS ? "bg-gradient-to-b from-blue-400 to-purple-500" : "bg-gradient-to-tr from-green-300 to-blue-500"}`}>
           
           {/* Grid Apps */}
           {!activeApp && (
             <div className="mt-16 px-6 grid grid-cols-4 gap-4 animate-in zoom-in-90 duration-300">
                {[
                  { name: 'Assistant', icon: <Mic className="w-6 h-6" />, action: () => setActiveApp('assistant'), color: isIOS ? 'bg-gradient-to-br from-purple-500 to-blue-500' : 'bg-white text-blue-500' },
                  { name: 'Phone', icon: <Phone className="w-6 h-6" />, color: 'bg-green-500' },
                  { name: 'Msgs', icon: <MessageSquare className="w-6 h-6" />, color: 'bg-green-400' },
                  { name: 'Camera', icon: <Camera className="w-6 h-6" />, color: 'bg-gray-400' },
                  { name: 'Browser', icon: <Chrome className="w-6 h-6" />, color: isIOS ? 'bg-white text-blue-500' : 'bg-yellow-400 text-white' },
                  { name: 'Mail', icon: <Mail className="w-6 h-6" />, color: 'bg-blue-400' },
                  { name: 'Music', icon: <Music className="w-6 h-6" />, color: 'bg-red-500' },
                  { name: 'Maps', icon: <Map className="w-6 h-6" />, color: 'bg-green-600' },
                ].map((app, i) => (
                  <div key={i} className="flex flex-col items-center gap-1" onClick={app.action}>
                    <div className={`w-14 h-14 ${isIOS ? 'rounded-2xl' : 'rounded-full'} ${app.color} shadow-lg flex items-center justify-center text-white cursor-pointer active:scale-90 transition-transform`}>
                      {app.icon}
                    </div>
                    <span className="text-white text-[10px] font-medium drop-shadow-md">{app.name}</span>
                  </div>
                ))}
             </div>
           )}

           {/* Assistant App Overlay */}
           {activeApp === 'assistant' && (
             <div className="absolute inset-0 bg-black/90 backdrop-blur-md flex flex-col animate-in slide-in-from-bottom duration-300 z-30">
                <div className="h-14 flex items-center px-4 border-b border-gray-800">
                   <ChevronLeft className="text-white w-6 h-6 cursor-pointer" onClick={() => setActiveApp(null)} />
                   <span className="text-white font-semibold ml-4">AI Assistant</span>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                        m.role === 'user' 
                          ? 'bg-blue-600 text-white rounded-tr-sm' 
                          : 'bg-gray-800 text-gray-100 rounded-tl-sm'
                      }`}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                  {isThinking && (
                     <div className="flex justify-start">
                       <div className="bg-gray-800 p-3 rounded-2xl rounded-tl-sm text-gray-400 text-xs">
                         Thinking...
                       </div>
                     </div>
                  )}
                </div>
                <div className="p-4 bg-gray-900 border-t border-gray-800 flex gap-2">
                   <input 
                     type="text" 
                     value={inputText}
                     onChange={e => setInputText(e.target.value)}
                     onKeyDown={e => e.key === 'Enter' && handleSend()}
                     placeholder="Ask anything..."
                     className="flex-1 bg-gray-800 rounded-full px-4 text-white text-sm focus:outline-none border border-gray-700 focus:border-blue-500"
                   />
                   <button onClick={handleSend} className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white active:scale-90 transition">
                     <Send className="w-4 h-4" />
                   </button>
                </div>
             </div>
           )}

           {/* Dock (iOS) or Nav Bar (Android) */}
           {isIOS ? (
             <div className="absolute bottom-6 left-4 right-4 h-20 bg-white/20 backdrop-blur-xl rounded-[30px] flex items-center justify-around px-2 z-10">
               {[0,1,2,3].map(i => (
                 <div key={i} className="w-14 h-14 bg-white/10 rounded-2xl"></div>
               ))}
             </div>
           ) : (
             <div className="absolute bottom-0 w-full h-12 flex items-center justify-center gap-12 z-10">
                <div className="w-4 h-4 border-2 border-white/70 rounded-sm rotate-45 transform" onClick={() => setActiveApp(null)}></div> {/* Back */}
                <div className="w-4 h-4 border-2 border-white/70 rounded-full"></div> {/* Home */}
                <div className="w-4 h-4 border-2 border-white/70 rounded-sm"></div> {/* Tasks */}
             </div>
           )}

           {/* Home Indicator (iOS) */}
           {isIOS && <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white rounded-full z-50" onClick={() => setActiveApp(null)}></div>}
           
           {/* Exit Simulator Button */}
           <button 
             onClick={onExit}
             className="absolute bottom-[-50px] left-1/2 -translate-x-1/2 text-gray-500 text-xs hover:text-white transition"
           >
             Power Off Device
           </button>
        </div>
      </div>
    </div>
  );
};

export default MobileOS;