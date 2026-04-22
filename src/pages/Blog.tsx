import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, User } from 'lucide-react';

export default function Blog() {
  const posts = [
    {
      title: 'How to Run Better Technical Interviews',
      excerpt: 'Beyond binary search: Focus on architectural thinking and collaboration patterns in your next high-level hire.',
      date: 'April 15, 2026',
      author: 'Sarah Chen',
      category: 'Hiring Strategy',
      img: 'https://picsum.photos/seed/blog1/600/400'
    },
    {
      title: 'AI in Recruitment: Bias vs. Efficiency',
      excerpt: 'How we used Gemini 1.5 Pro to build an interview assistant that actually reduces bias instead of amplifying it.',
      date: 'April 10, 2026',
      author: 'Elena Rodriguez',
      category: 'Product & AI',
      img: 'https://picsum.photos/seed/blog2/600/400'
    },
    {
      title: 'The Future of Remote Pair Programming',
      excerpt: 'Why the next decade of engineering will be defined by synchronous environments and real-time multiplayer tools.',
      date: 'April 02, 2026',
      author: 'Marcus Thorne',
      category: 'Technical',
      img: 'https://picsum.photos/seed/blog3/600/400'
    },
    {
      title: 'Reducing Stress in Coding Interviews',
      excerpt: 'A human-centric approach to evaluating candidates without the "LeatCode pressure cooker" environment.',
      date: 'March 25, 2026',
      author: 'Sarah Chen',
      category: 'Human Centric',
      img: 'https://picsum.photos/seed/blog4/600/400'
    }
  ];

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        <header className="mb-20">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-none">Engineering <br />Insights</h1>
          <p className="text-xl text-text-secondary max-w-2xl leading-relaxed">
            Thoughts on technical hiring, remote collaboration, AI engineering, 
            and building high-performance dev teams.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {posts.map((post, idx) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-8 border border-white/5 shadow-2xl">
                <img 
                  src={post.img} 
                  alt={post.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-primary/80 backdrop-blur-md text-[10px] font-bold text-white rounded-full uppercase tracking-widest">{post.category}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-6 text-xs text-text-secondary uppercase tracking-widest mb-4">
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {post.date}</span>
                <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> by {post.author}</span>
              </div>

              <h2 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors flex justify-between items-start">
                {post.title}
                <ArrowUpRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
              </h2>
              <p className="text-lg text-text-secondary leading-relaxed line-clamp-2">
                {post.excerpt}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <section className="mt-40 p-12 lg:p-20 bg-surface rounded-3xl border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
          <div className="max-w-2xl relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Stay ahead of the curve</h2>
            <p className="text-text-secondary mb-10 text-lg">Join 12,000+ engineering managers receiving our bi-weekly newsletter on technical hiring and team scaling.</p>
            <form className="flex flex-col sm:flex-row gap-4" onSubmit={e => e.preventDefault()}>
               <input 
                 type="email" 
                 placeholder="Enter your email"
                 className="flex-1 bg-black/20 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-primary transition-colors"
               />
               <button className="btn-primary whitespace-nowrap px-10">Subscribe</button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
