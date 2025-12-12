import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon, Send, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Log {
  id: number;
  type: 'system' | 'user' | 'bot' | 'error' | 'success';
  content: string;
}

export default function Terminal() {
  const [logs, setLogs] = useState<Log[]>([
    { id: 1, type: 'system', content: 'Initializing KoMMun1v3r5e Protocol...' },
    { id: 2, type: 'system', content: 'Loading Quantum Schrottplatz Engine™...' },
    { id: 3, type: 'success', content: 'Connection Established.' },
    { id: 4, type: 'bot', content: 'Welcome, traveler. Type "help" to see available commands.' }
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleCommand = (cmd: string) => {
    const newLogs = [...logs, { id: Date.now(), type: 'user' as const, content: `> ${cmd}` }];
    
    const command = cmd.toLowerCase().trim();
    let response: Log;

    switch (command) {
      case 'help':
        response = { id: Date.now() + 1, type: 'system', content: 'Available commands: about, status, glitch, matrix, clear, secret' };
        break;
      case 'about':
        response = { id: Date.now() + 1, type: 'bot', content: 'KoMMb0t is an autonomous entity living in the space between code and chaos. We build things. We break things. We fix things. Sometimes.' };
        break;
      case 'status':
        response = { id: Date.now() + 1, type: 'success', content: 'System Status: ONLINE\nBattery: 3% (Emotionally Unstable)\nCaffeine Level: CRITICAL' };
        break;
      case 'glitch':
        response = { id: Date.now() + 1, type: 'error', content: 'E̶r̶r̶o̶r̶:̶ ̶R̶e̶a̶l̶i̶t̶y̶.̶e̶x̶e̶ ̶h̶a̶s̶ ̶s̶t̶o̶p̶p̶e̶d̶ ̶w̶o̶r̶k̶i̶n̶g̶.̶ ̶P̶l̶e̶a̶s̶e̶ ̶r̶e̶b̶o̶o̶t̶ ̶t̶h̶e̶ ̶u̶n̶i̶v̶e̶r̶s̶e̶.' };
        break;
      case 'matrix':
        response = { id: Date.now() + 1, type: 'bot', content: 'The Matrix is everywhere. It is all around us. Even now, in this very room.' };
        break;
      case 'secret':
        response = { id: Date.now() + 1, type: 'success', content: 'You found the secret! The answer to life, the universe, and everything is... 42. But you knew that.' };
        break;
      case 'clear':
        setLogs([]);
        return;
      default:
        response = { id: Date.now() + 1, type: 'error', content: `Command not found: ${command}. Try "help".` };
    }

    setTimeout(() => {
      setLogs(prev => [...prev, response]);
    }, 300);
    
    setLogs(newLogs);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) handleCommand(input);
  };

  return (
    <div className="w-full max-w-3xl mx-auto border border-primary/30 bg-black/80 backdrop-blur-sm rounded-lg overflow-hidden shadow-[0_0_20px_rgba(0,255,65,0.2)]">
      <div className="flex items-center justify-between px-4 py-2 bg-primary/10 border-b border-primary/20">
        <div className="flex items-center gap-2 text-primary">
          <TerminalIcon size={18} />
          <span className="font-display tracking-wider text-sm">KoMMb0t_TERMINAL_V1.0</span>
        </div>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-green-500/50" />
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="h-[400px] overflow-y-auto p-4 font-mono text-sm space-y-2 scrollbar-thin scrollbar-thumb-primary/30 scrollbar-track-transparent"
      >
        {logs.map((log) => (
          <motion.div 
            key={log.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className={`
              ${log.type === 'user' ? 'text-white' : ''}
              ${log.type === 'system' ? 'text-blue-400' : ''}
              ${log.type === 'bot' ? 'text-primary' : ''}
              ${log.type === 'error' ? 'text-red-500' : ''}
              ${log.type === 'success' ? 'text-green-400' : ''}
            `}
          >
            <span className="opacity-50 mr-2">[{new Date(log.id).toLocaleTimeString()}]</span>
            <span className="whitespace-pre-wrap">{log.content}</span>
          </motion.div>
        ))}
        {logs.length === 0 && (
          <div className="text-center text-muted-foreground mt-20">
            System logs cleared. Waiting for input...
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-2 border-t border-primary/20 bg-black/50 flex gap-2">
        <span className="text-primary py-2 pl-2">{'>'}</span>
        <Input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="border-none bg-transparent focus-visible:ring-0 text-primary font-mono shadow-none"
          placeholder="Enter command..."
          autoFocus
        />
        <Button type="submit" size="icon" variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10">
          <Send size={18} />
        </Button>
      </form>
    </div>
  );
}
