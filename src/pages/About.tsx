import React from 'react';
import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Heart, Globe, Shield } from 'lucide-react';

export default function About() {
  const team = [
    { name: 'Dr. Sarah Chen', role: 'CEO & Founder', bio: 'Former Head of Engineering at Scale. AI Ethics PhD.', img: 'https://picsum.photos/seed/sarah/300/300' },
    { name: 'Marcus Thorne', role: 'CTO', bio: 'Early engineer at Vercel. Distributed systems architect.', img: 'https://picsum.photos/seed/marcus/300/300' },
    { name: 'Elena Rodriguez', role: 'Head of Product', bio: 'Leading Product at Stripe for 6 years. UX obsessée.', img: 'https://picsum.photos/seed/elena/300/300' }
  ];

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Mission */}
        <section className="text-center mb-32">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-primary font-bold text-xs uppercase tracking-widest mb-4 block underline underline-offset-8">Our Mission</span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-10 leading-none">Making Technical <br />Hiring Fairer & Faster</h1>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
              We started Kora because we were tired of hiring being broken. Coding interviews 
              should feel like a conversation between peers—not a high-pressure exam. 
              We're building tools that empower engineers to show their best work.
            </p>
          </motion.div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-32">
          {[
            { label: 'Founded', val: '2023' },
            { label: 'Interviews/month', val: '50k+' },
            { label: 'Team size', val: '45' },
            { label: 'Remote first', val: '100%' }
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-4xl font-bold mb-2 text-primary">{s.val}</div>
              <div className="text-xs text-text-secondary uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </section>

        {/* Values */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          <div className="space-y-6">
            <Heart className="w-10 h-10 text-red-400" />
            <h3 className="text-2xl font-bold">Human Centric</h3>
            <p className="text-text-secondary leading-relaxed">We believe candidate experience is as important as the outcome. We build tools that reduce anxiety and promote healthy collaboration.</p>
          </div>
          <div className="space-y-6">
            <Globe className="w-10 h-10 text-cyan-400" />
            <h3 className="text-2xl font-bold">Radical Transparency</h3>
            <p className="text-text-secondary leading-relaxed">Better hiring starts with clear communication. Our platform encourages shared scoring and transparent feedback loops.</p>
          </div>
          <div className="space-y-6">
            <Shield className="w-10 h-10 text-indigo-400" />
            <h3 className="text-2xl font-bold">Security & Trust</h3>
            <p className="text-text-secondary leading-relaxed">Your data is yours. We invest heavily in sandboxed environments and enterprise-grade security to protect your intellectual property.</p>
          </div>
        </section>

        {/* Team */}
        <section>
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-6">Built by engineers, for engineers</h2>
            <p className="text-text-secondary">We're a team of developers, researchers, and designers from across the globe.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {team.map((t) => (
              <div key={t.name} className="group cursor-pointer">
                <div className="aspect-square rounded-2xl overflow-hidden mb-6 border border-white/5 grayscale group-hover:grayscale-0 transition-all duration-500 shadow-2xl">
                  <img src={t.img} alt={t.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-xl font-bold mb-1">{t.name}</h3>
                <p className="text-primary text-sm font-medium mb-4">{t.role}</p>
                <p className="text-text-secondary text-sm leading-relaxed mb-6">{t.bio}</p>
                <div className="flex gap-4">
                  <Twitter className="w-4 h-4 text-text-secondary hover:text-white transition-colors" />
                  <Github className="w-4 h-4 text-text-secondary hover:text-white transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
