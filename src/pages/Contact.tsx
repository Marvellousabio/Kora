import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageSquare, Phone, Calendar, ChevronDown, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    { q: "How secure is the Kora code execution environment?", a: "Each code session runs in a isolated, ephemeral Docker container. We use network-level partitioning to ensure no data leaks between sessions." },
    { q: "Can we use our own question bank?", a: "Yes! Growth and Enterprise plans allow you to import your own questions with custom test cases and starter code." },
    { q: "What languages do you support?", a: "We support over 30 languages including C++, Java, Python, JavaScript, Ruby, Go, Rust, and Swift." },
    { q: "Does Kora integrate with Greenhouse or Lever?", a: "Enterprise customers have access to native integrations with popular ATS platforms like Greenhouse, Lever, and Ashby." }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          {/* Left: Contact Info */}
          <div className="space-y-12">
            <div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-none">Let's build <br />better teams.</h1>
              <p className="text-xl text-text-secondary leading-relaxed max-w-md">
                Have questions about enterprise scaling, features, or security? 
                Our team is here to help.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/20 group-hover:bg-primary transition-colors">
                  <Mail className="w-5 h-5 text-primary group-hover:text-white" />
                </div>
                <div>
                  <div className="text-xs text-text-secondary uppercase tracking-widest font-bold">Email us</div>
                  <div className="text-lg font-medium">sales@kora.engineering</div>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-cyan-400/10 rounded-2xl flex items-center justify-center border border-cyan-400/20 group-hover:bg-cyan-400 transition-colors">
                  <MessageSquare className="w-5 h-5 text-cyan-400 group-hover:text-white" />
                </div>
                <div>
                  <div className="text-xs text-text-secondary uppercase tracking-widest font-bold">Chat with support</div>
                  <div className="text-lg font-medium">Inside the Kora Dashboard</div>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-indigo-400/10 rounded-2xl flex items-center justify-center border border-indigo-400/20 group-hover:bg-indigo-400 transition-colors">
                  <Calendar className="w-5 h-5 text-indigo-400 group-hover:text-white" />
                </div>
                <div>
                  <div className="text-xs text-text-secondary uppercase tracking-widest font-bold">Book a call</div>
                  <div className="text-lg font-medium underline underline-offset-4 cursor-pointer">calendly.com/kora/demo</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="glass-card p-8 lg:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/20 blur-[60px] rounded-full" />
            
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  onSubmit={handleSubmit}
                  className="space-y-6 relative z-10"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">First Name</label>
                       <input required type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-3.5 focus:outline-none focus:border-primary transition-colors" placeholder="Jane" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">Last Name</label>
                       <input required type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-3.5 focus:outline-none focus:border-primary transition-colors" placeholder="Doe" />
                    </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">Work Email</label>
                     <input required type="email" className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-3.5 focus:outline-none focus:border-primary transition-colors" placeholder="jane@company.com" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">Company Name</label>
                     <input required type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-3.5 focus:outline-none focus:border-primary transition-colors" placeholder="Stripe" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">Message</label>
                     <textarea required rows={4} className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-3.5 focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Tell us about your hiring needs..." />
                  </div>
                  <button type="submit" className="btn-primary w-full py-4 text-lg">Send Message</button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-20 text-center space-y-6"
                >
                  <div className="w-20 h-20 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
                     <CheckCircle2 className="w-10 h-10 text-green-500" />
                  </div>
                  <h2 className="text-3xl font-bold">Message Sent!</h2>
                  <p className="text-text-secondary">Thanks for reaching out. A member of our team will get back to you within 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="text-primary font-bold hover:underline">Send another message</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* FAQ Section */}
        <section className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
             <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
             <p className="text-text-secondary">Everything you need to know about getting started with Kora.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-white/5 rounded-2xl overflow-hidden bg-surface/30">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-6 flex justify-between items-center text-left hover:bg-white/5 transition-colors"
                >
                  <span className="font-bold text-lg">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-text-secondary leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
