import React, { useState, useEffect, useRef } from 'react';
import { TerminalLine, OSType } from '../types';
import { executeCommand } from '../services/geminiService';
import { Terminal as TerminalIcon, Loader2 } from 'lucide-react';

interface TerminalProps {
  os: OSType;
  prompt: string;
  className?: string;
  onClose?: () => void;
}

const Terminal: React.FC<TerminalProps> = ({ os, prompt, className = '', onClose }) => {
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: 'init', type: 'output', content: `Welcome to ${os === OSType.MACOS ? 'Darwin/macOS' : os === OSType.LINUX ? 'Ubuntu 24.04 LTS' : 'Microsoft PowerShell'}` },
    { id: 'help', type: 'output', content: 'Type a command to interact with the system.' }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const handleKeyDown = async (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isProcessing && input.trim()) {
      const command = input;
      const newLine: TerminalLine = { id: Date.now().toString(), type: 'input', content: command };
      
      setLines(prev => [...prev, newLine]);
      setInput('');
      setIsProcessing(true);

      const history = lines.map(l => l.content);
      const response = await executeCommand(os, command, history);

      setLines(prev => [
        ...prev, 
        { id: (Date.now() + 1).toString(), type: 'output', content: response }
      ]);
      setIsProcessing(false);
    }
  };

  return (
    <div className={`flex flex-col h-full bg-black/90 text-green-400 font-mono text-sm overflow-hidden rounded-b-lg ${className}`} onClick={() => inputRef.current?.focus()}>
      <div className="flex-1 overflow-y-auto p-4 space-y-1" ref={scrollRef}>
        {lines.map((line) => (
          <div key={line.id} className={`${line.type === 'input' ? 'text-white' : 'text-green-400'} whitespace-pre-wrap break-words`}>
            {line.type === 'input' && <span className="mr-2 opacity-75">{prompt}</span>}
            {line.content}
          </div>
        ))}
        
        <div className="flex items-center">
          <span className="mr-2 text-white opacity-75">{prompt}</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent border-none outline-none text-white"
            autoFocus
            disabled={isProcessing}
          />
          {isProcessing && <Loader2 className="w-4 h-4 animate-spin ml-2 text-green-500" />}
        </div>
      </div>
    </div>
  );
};

export default Terminal;