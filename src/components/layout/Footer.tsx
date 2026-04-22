import React from 'react';
import { Link } from 'react-router-dom';
import { Command, Github, Twitter, Linkedin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-dark-bg border-t border-border pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Command className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tighter">Kora</span>
            </Link>
            <p className="text-text-secondary max-w-sm mb-8 leading-relaxed">
              Better code interviews, better hires. The technical interview platform built for fast-moving engineering teams.
            </p>
            <div className="flex gap-4">
              <Link to="#" className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center hover:bg-border transition-colors">
                <Github className="w-5 h-5 text-text-secondary" />
              </Link>
              <Link to="#" className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center hover:bg-border transition-colors">
                <Twitter className="w-5 h-5 text-text-secondary" />
              </Link>
              <Link to="#" className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center hover:bg-border transition-colors">
                <Linkedin className="w-5 h-5 text-text-secondary" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm text-text-secondary">
              <li><Link to="/blog" className="hover:text-text-primary transition-colors">Blog</Link></li>
              <li><Link to="/features" className="hover:text-text-primary transition-colors">Documentation</Link></li>
              <li><Link to="/contact" className="hover:text-text-primary transition-colors">Question Bank</Link></li>
              <li><Link to="/contact" className="hover:text-text-primary transition-colors">Support</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-text-secondary">
              <li><Link to="/about" className="hover:text-text-primary transition-colors">About Us</Link></li>
              <li><Link to="/about" className="hover:text-text-primary transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-text-primary transition-colors">Contact</Link></li>
              <li><Link to="/pricing" className="hover:text-text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-text-secondary">
              <li><Link to="/pricing" className="hover:text-text-primary transition-colors">Pricing</Link></li>
              <li><Link to="/features" className="hover:text-text-primary transition-colors">Features</Link></li>
              <li><Link to="/interview/demo" className="hover:text-text-primary transition-colors">Live Demo</Link></li>
              <li><Link to="/pricing" className="hover:text-text-primary transition-colors">Security</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-secondary uppercase tracking-widest">
          <p>© 2026 Kora Technologies Inc. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="#" className="hover:text-text-primary">Status</Link>
            <Link to="#" className="hover:text-text-primary">Terms</Link>
            <Link to="#" className="hover:text-text-primary">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
