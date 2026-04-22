import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Video, 
  Terminal, 
  BrainCircuit, 
  ShieldCheck, 
  FileText,
  Clock,
  Layers,
  Sparkles
} from 'lucide-react';

export default function Features() {
  const sections = [
    {
      title: 'Real-Time Collaborative Editor',
      desc: 'Our editor is powered by Monaco—the same engine behind VS Code. Experience zero-latency typing, cursor sync, and language-aware syntax highlighting.',
      features: ['Cursor presence', 'Multi-file support', 'Syntax highlighting', 'Language switching'],
      icon: Code2,
      image: 'https://picsum.photos/seed/editor/800/500'
    },
    {
      title: 'High-Definition Video Calls',
      desc: 'Don\'t jump back and forth between Zoom and a text editor. Kora includes localized, low-latency video and audio calls optimized for interviews.',
      features: ['Screen sharing', 'Connection quality indicators', 'No-install required', 'Camera/Mic controls'],
      icon: Video,
      image: 'https://picsum.photos/seed/video/800/500',
      reverse: true
    },
    {
      title: 'AI-Powered Interview Insights',
      desc: 'Harness the power of Gemini 1.5 Pro to help candidates get unstuck or assist interviewers in generating relevant follow-up questions based on the candidate\'s code.',
      features: ['Intelligent hints', 'Mistake explanation', 'Follow-up questions', 'Reasoning scores'],
      icon: BrainCircuit,
      image: 'https://picsum.photos/seed/ai/800/500'
    }
  ];

  return (
    <div className="pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <header className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <span className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Product Stack</span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-none">Built for High-Stakes <br />Engineering Teams</h1>
            <p className="text-text-secondary text-xl max-w-2xl mx-auto">
              Everything in Kora is engineered to remove friction from the technical 
              interview, allowing you to focus on the candidate—not the tools.
            </p>
          </motion.div>
        </header>

        <div className="space-y-40">
          {sections.map((section, idx) => (
            <div key={section.title} className={`flex flex-col ${section.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-20`}>
              <div className="flex-1">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 border border-primary/20">
                  <section.icon className="w-7 h-7 text-primary" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">{section.title}</h2>
                <p className="text-lg text-text-secondary mb-10 leading-relaxed">
                  {section.desc}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {section.features.map(f => (
                    <div key={f} className="flex items-center gap-2 text-sm text-text-primary font-medium">
                      <Sparkles className="w-4 h-4 text-primary" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 relative">
                <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
                <motion.div
                  initial={{ opacity: 0, x: section.reverse ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <img 
                    src={section.image} 
                    alt={section.title} 
                    referrerPolicy="no-referrer"
                    className="rounded-2xl border border-white/10 shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700" 
                  />
                </motion.div>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Grid */}
        <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="glass-card p-10 flex flex-col items-center text-center">
             <Terminal className="w-10 h-10 text-cyan-400 mb-6" />
             <h3 className="text-xl font-bold mb-4">Sandboxed Execution</h3>
             <p className="text-text-secondary text-sm leading-relaxed">Secure environment for running code across 30+ languages without local environment setup.</p>
           </div>
           <div className="glass-card p-10 flex flex-col items-center text-center">
             <ShieldCheck className="w-10 h-10 text-green-400 mb-6" />
             <h3 className="text-xl font-bold mb-4">SOC2 Compliant</h3>
             <p className="text-text-secondary text-sm leading-relaxed">Enterprise-grade security with data encryption at rest and in transit. Your data stays yours.</p>
           </div>
           <div className="glass-card p-10 flex flex-col items-center text-center">
             <FileText className="w-10 h-10 text-amber-400 mb-6" />
             <h3 className="text-xl font-bold mb-4">Question Library</h3>
             <p className="text-text-secondary text-sm leading-relaxed">Curated bank of technical problems used by top tech companies, ranging from algorithmic to system design.</p>
           </div>
        </div>
      </div>
    </div>
  );
}
