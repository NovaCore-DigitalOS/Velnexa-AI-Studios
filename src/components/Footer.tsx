import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#060608] border-t border-white/10 pt-16 pb-12 text-neutral-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-3 w-fit">
              <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-white/15 flex items-center justify-center text-white font-display font-bold text-lg">
                VX
              </div>
              <span className="font-display font-bold text-2xl text-white tracking-wide">
                {siteConfig.brandName}
              </span>
            </Link>

            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
              AI Creative Production for Brands That Want to Stand Out. Turning physical products into broadcast commercials, studio photography, and social campaigns.
            </p>

            <div className="pt-2 text-xs font-mono text-neutral-500">
              <span>CREATIVE IDENTITIES: </span>
              <span className="text-neutral-300">NOVIXA · VIREXA · VELNXA</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2 space-y-3">
            <span className="block text-xs font-mono uppercase text-neutral-500 tracking-wider">
              Explore
            </span>
            <div className="flex flex-col space-y-2 text-sm font-medium">
              <Link to="/work" className="text-neutral-300 hover:text-white transition-colors">Work</Link>
              <Link to="/services" className="text-neutral-300 hover:text-white transition-colors">Services</Link>
              <Link to="/solutions" className="text-neutral-300 hover:text-white transition-colors">Solutions</Link>
              <Link to="/process" className="text-neutral-300 hover:text-white transition-colors">Process</Link>
              <Link to="/about" className="text-neutral-300 hover:text-white transition-colors">About</Link>
              <Link to="/studio" className="text-neutral-300 hover:text-white transition-colors">Studio</Link>
              <Link to="/contact" className="text-neutral-300 hover:text-white transition-colors">Contact</Link>
            </div>
          </div>

          {/* Services Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="block text-xs font-mono uppercase text-neutral-500 tracking-wider">
              Services
            </span>
            <div className="flex flex-col space-y-2 text-sm font-medium">
              <Link to="/services/ai-product-video" className="text-neutral-300 hover:text-white transition-colors">AI Product Video</Link>
              <Link to="/services/ai-product-photography" className="text-neutral-300 hover:text-white transition-colors">AI Product Photography</Link>
              <Link to="/services/ai-ugc-video" className="text-neutral-300 hover:text-white transition-colors">AI UGC Video</Link>
              <Link to="/services/ai-spokesperson-video" className="text-neutral-300 hover:text-white transition-colors">AI Spokesperson</Link>
              <Link to="/services/ai-cartoon-video" className="text-neutral-300 hover:text-white transition-colors">AI Cartoon Video</Link>
              <Link to="/services/ai-image-editing" className="text-neutral-300 hover:text-white transition-colors">AI Image Editing</Link>
            </div>
          </div>

          {/* Contact Emails & Legal */}
          <div className="md:col-span-3 space-y-3">
            <span className="block text-xs font-mono uppercase text-neutral-500 tracking-wider">
              Studio Contact Channels
            </span>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-neutral-300">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="mailto:ai.novixa@gmail.com" className="hover:text-white transition-colors">
                  ai.novixa@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-neutral-300">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <a href="mailto:ai.virexastudio@gmail.com" className="hover:text-white transition-colors">
                  ai.virexastudio@gmail.com
                </a>
              </div>
            </div>

            <div className="pt-4 text-xs text-neutral-500 leading-relaxed">
              Commercial studio licensing & global campaign rights included on all deliverables.
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <p>© 2026 Velnxa AI Studios. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <span>AI VISUAL PRODUCTION / 2026</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-900 border border-white/10 text-neutral-300 hover:text-white hover:border-white/20 transition-all"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
