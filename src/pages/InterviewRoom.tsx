import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { 
  Terminal, 
  Play, 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  BrainCircuit, 
  ChevronRight, 
  Timer,
  Settings,
  LogOut,
  Sparkles,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSocket } from '../hooks/useSocket';
import { GoogleGenAI } from '@google/genai';

const INITIAL_CODE = `// Welcome to Kora Interview Room
// Start writing code here...

function solveProblem(input) {
  // Your solution here
  return input;
}
`;

export default function InterviewRoom() {
  const { roomId } = useParams();
  const userName = localStorage.getItem('kora_user') || 'Anonymous';
  const { socket, isConnected } = useSocket(roomId || 'demo', userName);

  const [code, setCode] = useState(INITIAL_CODE);
  const [language, setLanguage] = useState('javascript');
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [output, setOutput] = useState('');
  const [hints, setHints] = useState<{role: string, text: string}[]>([]);
  const [isGeneratingHint, setIsGeneratingHint] = useState(false);
  const [time, setTime] = useState(0);

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const interval = setInterval(() => setTime(t => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isCameraOn) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: isMicOn })
        .then(stream => {
          if (videoRef.current) videoRef.current.srcObject = stream;
        })
        .catch(err => console.error("Camera access error:", err));
    } else {
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
        videoRef.current.srcObject = null;
      }
    }
  }, [isCameraOn, isMicOn]);

  useEffect(() => {
    if (!socket) return;

    socket.on('code-update', ({ code: newCode, language: newLang }) => {
      setCode(newCode);
      setLanguage(newLang);
    });

    socket.on('sync-state', ({ code: syncedCode, language: syncedLang }) => {
      setCode(syncedCode);
      setLanguage(syncedLang);
    });

    return () => {
      socket.off('code-update');
      socket.off('sync-state');
    };
  }, [socket]);

  const handleEditorChange = (value: string | undefined) => {
    const newCode = value || '';
    setCode(newCode);
    socket?.emit('code-change', { roomId, code: newCode, language });
  };

  const runCode = () => {
    setOutput('Running code...\n');
    setTimeout(() => {
      setOutput(prev => prev + '> Output: Test passed (fake execution)\n> Time: 12ms');
    }, 800);
  };

  const getAIHint = async () => {
    setIsGeneratingHint(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are an expert interview assistant. Code:\n${code}\nLanguage: ${language}\nProvide a short, helpful hint without giving away the full solution.`,
      });
      const hintText = response.text || "AI is thinking...";
      setHints(prev => [...prev, { role: 'ai', text: hintText }]);
    } catch (error) {
      console.error("AI Error:", error);
      setHints(prev => [...prev, { role: 'system', text: "Failed to connect to AI assistant." }]);
    }
    setIsGeneratingHint(false);
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h > 0 ? h + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-screen flex flex-col bg-dark-bg text-text-primary overflow-hidden">
      {/* Top Bar */}
      <header className="h-14 border-b border-border flex items-center justify-between px-6 bg-surface shrink-0 z-20">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-primary/20">K</div>
            <span className="text-xl font-bold tracking-tight">Kora</span>
          </Link>
          <div className="h-4 w-px bg-border" />
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">Room ID:</span>
            <code className="bg-border px-2 py-1 rounded text-accent text-xs font-mono">{roomId || 'DEMO-8294-KRA'}</code>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 text-sm font-mono">
            <div className={`w-2 h-2 rounded-full bg-red-500 ${isConnected ? 'animate-pulse' : ''}`}></div>
            <span className="text-text-primary">{formatTime(time)}</span>
            <span className="text-text-secondary">/ 60:00</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-1.5 bg-border hover:bg-white/5 rounded-md text-sm font-semibold transition-colors">Invite</button>
            <Link to="/" className="btn-danger-soft py-1.5 px-4 text-sm">
              End Session
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Problem Statement */}
        <aside className="w-72 border-r border-border bg-dark-bg flex flex-col overflow-hidden shrink-0">
          <div className="sidebar-header">
            <h3 className="sidebar-label">Problem</h3>
            <span className="tag tag-success">Medium</span>
          </div>
          <div className="p-5 space-y-4 overflow-y-auto text-sm leading-relaxed text-text-secondary">
            <h2 className="text-text-primary text-lg font-semibold">Valid Sudoku</h2>
            <p>Determine if a 9 x 9 Sudoku board is valid. Only the filled cells need to be validated according to the following rules:</p>
            <ol className="list-decimal pl-4 space-y-2">
              <li>Each row must contain digits 1-9 without repetition.</li>
              <li>Each column must contain digits 1-9 without repetition.</li>
              <li>Each sub-box must contain digits 1-9 without repetition.</li>
            </ol>
            <div className="p-3 bg-surface rounded-lg border border-border font-mono text-xs">
              <p className="text-primary">// Input</p>
              <p className="text-text-primary">board = [["5","3",".",...]]</p>
              <p className="mt-2 text-primary">// Output</p>
              <p className="text-text-primary">true</p>
            </div>
          </div>
        </aside>

        {/* Editor Area */}
        <div className="flex-1 flex flex-col bg-dark-bg min-w-0 border-r border-border relative">
          <div className="sidebar-header bg-surface/50">
            <div className="flex items-center gap-4">
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-sm font-semibold text-text-primary outline-none cursor-pointer"
              >
                <option value="javascript">JavaScript (Node v18)</option>
                <option value="python">Python 3.10</option>
                <option value="cpp">C++ 17</option>
                <option value="java">Java 11</option>
                <option value="go">Go 1.21</option>
                <option value="rust">Rust 1.70</option>
              </select>
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                <span className="w-2 h-2 rounded-full bg-accent"></span>
              </div>
            </div>
            <button 
              onClick={runCode}
              className="px-4 py-1.5 bg-primary hover:bg-primary/90 text-white rounded text-sm font-semibold transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
            >
              <Play className="w-3 h-3 fill-current" /> Run Code
            </button>
          </div>
          <div className="flex-1 relative overflow-hidden font-mono text-[13px]">
            <Editor
              height="100%"
              theme="vs-dark"
              language={language}
              value={code}
              onChange={handleEditorChange}
              options={{
                fontSize: 13,
                fontFamily: 'JetBrains Mono',
                minimap: { enabled: false },
                lineNumbers: 'on',
                padding: { top: 24 },
                scrollbar: {
                  vertical: 'visible',
                  horizontal: 'visible',
                  verticalScrollbarSize: 10,
                  horizontalScrollbarSize: 10
                }
              }}
            />
            {/* Fake Cursor for aesthetic */}
            <div className="absolute top-[110px] left-[200px] w-0.5 h-5 bg-accent shadow-[0_0_8px_rgba(6,182,212,0.6)] pointer-events-none">
              <div className="absolute -top-5 left-0 bg-accent text-black px-1.5 py-0.5 rounded-sm text-[10px] font-bold whitespace-nowrap">Candidate</div>
            </div>
          </div>
          
          {/* Terminal / Output */}
          <div className="h-40 border-t border-border bg-dark-bg flex flex-col">
            <div className="h-8 px-4 flex items-center justify-between border-b border-border bg-surface/30">
              <span className="sidebar-label">Output</span>
              <span className="text-[10px] text-primary italic">Execution: 12ms</span>
            </div>
            <div className="p-3 font-mono text-xs text-text-secondary overflow-y-auto space-y-1">
              {!output ? (
                <div className="text-text-secondary italic opacity-50">Waiting for code execution...</div>
              ) : (
                <>
                   <div className="flex gap-2">
                     <span className="text-success">✔</span>
                     <span>Test Case 1 passed: Input: board1</span>
                   </div>
                   <div className="flex gap-2">
                     <span className="text-success">✔</span>
                     <span>Test Case 2 passed: Input: board2</span>
                   </div>
                   <div className="mt-2 pt-2 border-t border-border text-text-primary font-bold">
                     {output}
                   </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Side Panel (Video & AI) */}
        <aside className="w-80 border-l border-border bg-surface flex flex-col overflow-hidden shrink-0">
          {/* Video Feed Grid */}
          <div className="p-4 grid grid-cols-1 gap-4 border-b border-border">
            <div className="aspect-video bg-dark-bg rounded-xl relative overflow-hidden ring-1 ring-border group">
              <video 
                ref={videoRef} 
                autoPlay 
                muted 
                playsInline 
                className="w-full h-full object-cover scale-x-[-1]" 
              />
              {!isCameraOn && (
                <div className="absolute inset-0 flex items-center justify-center bg-surface/80">
                  <VideoOff className="w-12 h-12 text-text-secondary/20" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-success ring-4 ring-success/20"></div>
                 <span className="text-xs font-semibold text-white">Alex Johnson (You)</span>
              </div>
              <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setIsMicOn(!isMicOn)} className={`w-7 h-7 rounded-full backdrop-blur-md flex items-center justify-center ${isMicOn ? 'bg-white/10' : 'bg-danger/50'}`}>
                  {isMicOn ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                </button>
                <button onClick={() => setIsCameraOn(!isCameraOn)} className={`w-7 h-7 rounded-full backdrop-blur-md flex items-center justify-center ${isCameraOn ? 'bg-white/10' : 'bg-danger/50'}`}>
                  {isCameraOn ? <Video className="w-3.5 h-3.5" /> : <VideoOff className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="aspect-video bg-dark-bg rounded-xl relative overflow-hidden ring-2 ring-primary/50">
               <img src="https://picsum.photos/seed/interviewer/400/225" alt="Interviewer" referrerPolicy="no-referrer" className="w-full h-full object-cover opacity-80" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
               <div className="absolute bottom-3 left-3 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-success ring-4 ring-success/20"></div>
                 <span className="text-xs font-semibold text-white">Sarah Chen (Interviewer)</span>
              </div>
            </div>
          </div>

          {/* AI Assistant Chat */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex border-b border-border h-10 shrink-0">
              <button className="flex-1 text-[10px] font-bold uppercase tracking-widest text-text-primary border-b-2 border-primary">AI Assistant</button>
              <button className="flex-1 text-[10px] font-bold uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors">Notes</button>
              <button className="flex-1 text-[10px] font-bold uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors">Questions</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-dark-bg/20">
              {hints.length === 0 && (
                <div className="bg-dark-bg rounded-lg p-4 border border-border shadow-sm">
                  <p className="text-[11px] text-text-secondary leading-relaxed space-y-1">
                    <span className="text-primary font-bold uppercase text-[9px] tracking-wider block mb-1">Kora AI Engine</span>
                    Hello Alex! I can help analyze your code or suggest improvements. Ask for a hint when you're ready.
                  </p>
                </div>
              )}
              {hints.map((hint, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`p-3 rounded-lg border text-xs leading-relaxed ${
                    hint.role === 'ai' 
                      ? 'bg-dark-bg border-border text-text-secondary' 
                      : 'bg-primary/5 border-primary/20 text-indigo-100'
                  }`}
                >
                  {hint.role === 'ai' && <span className="text-primary font-bold uppercase text-[9px] tracking-wider block mb-1">AI Assistant</span>}
                  {hint.text}
                </motion.div>
              ))}
              {isGeneratingHint && (
                <div className="flex gap-1.5 p-3">
                  <div className="w-1 h-1 bg-primary rounded-full animate-bounce" />
                  <div className="w-1 h-1 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1 h-1 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              )}

              {/* Suggested Questions (SaaS feel) */}
              <div className="pt-4 space-y-2">
                 <h4 className="sidebar-label mb-2">Suggested Questions</h4>
                 <div className="p-2.5 bg-surface/50 rounded border border-border text-[11px] text-text-primary cursor-pointer hover:border-primary/50 transition-colors">
                   How would you optimize this for N-dimensional boards?
                 </div>
                 <div className="p-2.5 bg-surface/50 rounded border border-border text-[11px] text-text-primary cursor-pointer hover:border-primary/50 transition-colors">
                   Can we reduce the space complexity to O(1)?
                 </div>
              </div>
            </div>

            {/* AI Prompt Box */}
            <div className="p-4 border-t border-border bg-dark-bg/50 shrink-0">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Ask AI for a hint..." 
                  onKeyDown={(e) => e.key === 'Enter' && getAIHint()}
                  className="w-full bg-border border border-border rounded-lg py-2 pl-3 pr-10 text-xs focus:border-primary outline-none transition-colors text-text-primary placeholder:text-text-secondary/50"
                />
                <button 
                  onClick={getAIHint}
                  disabled={isGeneratingHint}
                  className="absolute right-1.5 top-1.5 p-1 bg-primary rounded text-white hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  <BrainCircuit className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Bottom Toolbar */}
      <footer className="h-10 bg-dark-bg border-t border-border flex items-center justify-between px-6 shrink-0 z-20">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-text-secondary font-medium tracking-tight">Line 13, Col 42</span>
          </div>
          <div className="h-3 w-px bg-border" />
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-success font-medium italic animate-pulse">Auto-save semi-active</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex -space-x-1.5">
            <div className="w-5 h-5 rounded-full ring-2 ring-dark-bg bg-primary flex items-center justify-center text-[8px] font-bold border border-white/10 shadow-sm shadow-primary/20">S</div>
            <div className="w-5 h-5 rounded-full ring-2 ring-dark-bg bg-accent flex items-center justify-center text-[8px] font-bold text-black border border-white/10 shadow-sm shadow-accent/20">A</div>
          </div>
          <span className="text-[10px] text-text-secondary font-medium tracking-tight">Synced with candidate</span>
        </div>
      </footer>
    </div>

  );
}
