import React, { useState } from 'react';
import { Play, Sparkles, Film } from 'lucide-react';
import { VideoLightboxModal } from './VideoLightboxModal';

// Local generated hero image
import heroCinematic from '../assets/images/velnxa_hero_cinematic_1786321973318.jpg';

export const ShowreelSection: React.FC = () => {
  const [showreelOpen, setShowreelOpen] = useState(false);

  return (
    <section className="py-24 bg-[#08080a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Container */}
        <div className="relative rounded-3xl overflow-hidden border border-white/20 bg-neutral-900 shadow-2xl group">
          
          {/* Background Poster Image */}
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-black">
            <img
              src={heroCinematic}
              alt="Velnxa Showreel Poster"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            {/* Content Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20">
                <Film className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-xs font-mono font-semibold tracking-widest text-neutral-200 uppercase">
                  CINEMATIC SHOWREEL
                </span>
              </div>

              <h2 className="text-3xl sm:text-6xl font-display font-extrabold text-white tracking-tight">
                See What AI Can Do.
              </h2>

              {/* Play Button Trigger */}
              <button
                onClick={() => setShowreelOpen(true)}
                className="group/btn inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-semibold text-sm transition-all duration-300 hover:bg-neutral-200 hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.3)] active:scale-95"
              >
                <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center group-hover/btn:scale-110 transition-transform">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </div>
                <span>WATCH SHOWREEL →</span>
              </button>

            </div>

            {/* Bottom Label */}
            <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs font-mono text-neutral-400 z-10 border-t border-white/10 pt-3">
              <span>2026 EDITION</span>
              <span>FULL 4K MASTER</span>
            </div>

          </div>

        </div>

      </div>

      {/* Video Modal */}
      <VideoLightboxModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
        title="VELNXA AI STUDIOS — 2026 Official Creative Showreel"
      />
    </section>
  );
};
