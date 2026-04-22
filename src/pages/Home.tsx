import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Terminal, 
  Video, 
  Zap, 
  Shield, 
  Users, 
  BrainCircuit, 
  ArrowRight,
  Code2,
  MousePointer2
} from 'lucide-react';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const features = [
    {
      title: 'Real-Time Sync',
      desc: 'Monaco-based editor with ultra-low latency cursor and typing sync.',
      icon: Code2,
      color: 'text-indigo-400'
    },
    {
      title: 'Video Interviews',
      desc: 'Built-in reliable video and audio for a unified interview experience.',
      icon: Video,
      color: 'text-cyan-400'
    },
    {
      title: 'AI Hint Engine',
      desc: 'Intelligent hints to help candidates get unblocked during interviews.',
      icon: BrainCircuit,
      color: 'text-purple-400'
    },
    {
      title: 'Multi-Language',
      desc: 'Support for Python, JS, C++, Java, and 30+ other languages.',
      icon: Terminal,
      color: 'text-orange-400'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-xs font-semibold text-primary mb-8 uppercase tracking-wider">
              <Zap className="w-3 h-3" /> Now powered by Gemini 1.5 Pro
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[0.9] tracking-tighter">
              Real-Time Code Interviews <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                That Feel Natural
              </span>
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-12">
              Run collaborative coding interviews with live editor sync, video calls, 
              code execution, and AI assistance. Build your dream team, faster.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/interview/demo" className="btn-primary w-full sm:w-auto text-lg flex items-center justify-center gap-2 group">
                Start Free Trial <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/contact" className="btn-outline w-full sm:w-auto text-lg">
                Book a Demo
              </Link>
            </div>
          </motion.div>

          {/* Editor Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-20 relative px-4"
          >
            <div className="max-w-5xl mx-auto rounded-3xl border border-border bg-surface shadow-2xl overflow-hidden group">
              <div className="h-10 border-b border-border bg-white/5 flex items-center justify-between px-4">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
                </div>
                <div className="text-[10px] text-text-secondary uppercase tracking-[0.3em] font-bold">
                  Session: KRA-8294-ENG
                </div>
                <div className="w-16 flex justify-end">
                   <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                </div>
              </div>
              <div className="flex aspect-video md:aspect-[21/9]">
                {/* Mock Sidebar */}
                <div className="w-48 bg-dark-bg border-r border-border p-4 hidden md:block">
                   <div className="sidebar-label mb-4">Problem</div>
                   <div className="h-2 w-full bg-border rounded mb-2" />
                   <div className="h-2 w-3/4 bg-border rounded mb-6" />
                   <div className="sidebar-label mb-4">Constraints</div>
                   <div className="h-2 w-1/2 bg-border rounded mb-2" />
                </div>
                <div className="flex-1 p-6 text-left font-mono text-xs space-y-2 group-hover:text-primary transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="text-pink-500">class</span>
                    <span className="text-accent">Solution</span>:
                  </div>
                  <div className="pl-4 border-l-2 border-border ml-2 flex items-center gap-1">
                    <span className="text-pink-500">def</span> <span className="text-accent">isValidSudoku</span>(self, board):
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-0.5 h-4 bg-primary"
                    />
                  </div>
                  <div className="pl-8 border-l-2 border-border ml-2">
                    <span className="text-text-secondary"># Checking rows and columns...</span>
                  </div>
                  <div className="pl-4 border-l-2 border-border ml-2">
                    <span className="text-accent">return</span> <span className="text-success">True</span>
                  </div>
                </div>
                <div className="w-1/3 border-l border-border bg-dark-bg/50 p-4 flex flex-col gap-4">
                  <div className="aspect-video bg-surface rounded-xl border border-border relative overflow-hidden ring-1 ring-white/5">
                    <img src="https://picsum.photos/seed/candidate/400/225" alt="Candidate" referrerPolicy="no-referrer" className="object-cover w-full h-full opacity-80" />
                    <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/50 backdrop-blur rounded text-[8px] uppercase font-bold tracking-widest leading-none">Candidate</div>
                  </div>
                  <div className="aspect-video bg-surface rounded-xl border border-border relative overflow-hidden ring-1 ring-white/5">
                    <img src="https://picsum.photos/seed/interviewer/400/225" alt="Interviewer" referrerPolicy="no-referrer" className="object-cover w-full h-full opacity-80" />
                    <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/50 backdrop-blur rounded text-[8px] uppercase font-bold tracking-widest leading-none">Interviewer</div>
                  </div>
                </div>
              </div>

              {/* Floating Cursors */}
              <motion.div 
                animate={{ x: [100, 300, 150], y: [100, 50, 120] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 left-0 flex items-center gap-2 pointer-events-none"
              >
                <MousePointer2 className="w-5 h-5 text-primary fill-primary" />
                <span className="px-2 py-1 bg-primary rounded text-[10px] font-bold">Hiring Manager</span>
              </motion.div>
              <motion.div 
                animate={{ x: [500, 200, 450], y: [150, 250, 100] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 left-0 flex items-center gap-2 pointer-events-none"
              >
                <MousePointer2 className="w-5 h-5 text-accent fill-accent" />
                <span className="px-2 py-1 bg-accent rounded text-[10px] font-bold">Lead Candidate</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 border-y border-white/5 bg-surface/30">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm font-semibold text-text-secondary uppercase tracking-[0.2em] mb-12">
            Trusted by modern engineering teams at
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale filter">
            <div className="text-xl font-bold flex items-center gap-2"><div className="w-4 h-4 bg-primary rounded-sm" /> VERCEL</div>
            <div className="text-xl font-bold flex items-center gap-2"><div className="w-4 h-4 bg-accent rounded-sm" /> STRIPE</div>
            <div className="text-xl font-bold flex items-center gap-2"><div className="w-4 h-4 bg-white rounded-sm" /> LINEAR</div>
            <div className="text-xl font-bold flex items-center gap-2"><div className="w-4 h-4 bg-indigo-500 rounded-sm" /> NOTION</div>
            <div className="text-xl font-bold flex items-center gap-2"><div className="w-4 h-4 bg-orange-500 rounded-sm" /> GITHUB</div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Designed for Better Interviews</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Everything you need to run fair, effective, and collaborative technical interviews 
              without jumping between different tools.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="glass-card p-8 group hover:bg-surface transition-all"
              >
                <div className={`w-12 h-12 rounded-2xl bg-surface border border-white/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform ${feature.color}`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-text-secondary leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-primary/5 relative">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight"> Ready to hire your <br />next 10x engineer?</h2>
          <p className="text-xl text-text-secondary mb-12">
            Join thousands of teams using Kora to build human-centric hiring processes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/interview/demo" className="btn-primary text-xl px-10 py-5">
              Get Started for Free
            </Link>
            <Link to="/contact" className="text-text-primary font-medium hover:underline underline-offset-8">
              Talk to Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
