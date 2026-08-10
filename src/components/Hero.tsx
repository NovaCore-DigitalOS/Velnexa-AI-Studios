import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, Pause, Sparkles, Layers, Eye, Film } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

// Local generated assets
import heroCinematic from '../assets/images/velnxa_hero_cinematic_1786321973318.jpg';
import techHeadphone from '../assets/images/velnxa_tech_headphone_1786321984637.jpg';
import beautySerum from '../assets/images/velnxa_beauty_serum_1786321994125.jpg';
import spokespersonAvatar from '../assets/images/velnxa_spokesperson_avatar_1786322004952.jpg';

interface HeroProps {
  onStartProject: () => void;
  onViewWork: () => void;
}

const reelSlides = [
  {
    id: 'slide_1',
    category: 'Product Commercial',
    title: 'Cinematic Liquid & Volumetric Motion',
    image: heroCinematic,
    tag: '01 / COMMERCIAL'
  },
  {
    id: 'slide_2',
    category: 'AI Photoshoot',
    title: 'High-Fashion Botanical Skincare',
    image: beautySerum,
    tag: '02 / PHOTOSHOOT'
  },
  {
    id: 'slide_3',
    category: 'Spokesperson',
    title: 'Executive AI Presenter',
    image: spokespersonAvatar,
    tag: '03 / SPOKESPERSON'
  },
  {
    id: 'slide_4',
    category: 'Product Transformation',
    title: 'Futuristic Titanium Audio Device',
    image: techHeadphone,
    tag: '04 / TRANSFORMATION'
  },
  {
    id: 'slide_5',
    category: 'UGC Video',
    title: 'Authentic Creator Review Ad',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
    tag: '05 / UGC VIDEO'
  },
  {
    id: 'slide_6',
    category: 'Cartoon & Mascot',
    title: '3D Stylized Brand Character',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    tag: '06 / CARTOON'
  }
];

export const Hero: React.FC<HeroProps> = ({ onStartProject, onViewWork }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % reelSlides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const currentSlide = reelSlides[activeSlide];

  return (
    <section className="relative min-h-screen pt-28 pb-20 flex flex-col justify-center overflow-hidden bg-[#08080a]">
      {/* Background Subtle Gradient Spheres */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 sm:space-y-8">
            
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-xs font-mono font-semibold tracking-widest text-neutral-300 uppercase">
                {siteConfig.eyebrow}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight leading-[1.05]">
              We Turn Products Into <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
                Visual Experiences.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-neutral-400 max-w-2xl leading-relaxed font-normal">
              {siteConfig.heroSubtitle}
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <button
                onClick={onViewWork}
                className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm transition-all duration-300 hover:bg-neutral-200 hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] active:scale-95 w-full sm:w-auto"
              >
                <span>View Our Work</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                onClick={onStartProject}
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-neutral-900 text-white border border-white/15 font-medium text-sm transition-all duration-300 hover:bg-neutral-800 hover:border-white/30 active:scale-95 w-full sm:w-auto"
              >
                <span>Start a Project</span>
                <Sparkles className="w-4 h-4 text-blue-400 transition-transform duration-300 group-hover:rotate-12" />
              </button>
            </div>

            {/* Micro stats / Trust indicator */}
            <div className="pt-6 border-t border-white/10 w-full grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <span className="block font-display font-bold text-xl text-white">100%</span>
                <span className="text-xs text-neutral-500 uppercase font-mono tracking-wider">AI Powered</span>
              </div>
              <div>
                <span className="block font-display font-bold text-xl text-white">Commercial</span>
                <span className="text-xs text-neutral-500 uppercase font-mono tracking-wider">Grade Quality</span>
              </div>
              <div>
                <span className="block font-display font-bold text-xl text-white">4K Renders</span>
                <span className="text-xs text-neutral-500 uppercase font-mono tracking-wider">Campaign Ready</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Reel */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-neutral-900 shadow-2xl group glow-subtle">
              
              {/* Media Container */}
              <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] w-full overflow-hidden bg-black">
                <img
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-all duration-700 ease-out transform scale-105 group-hover:scale-110"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

                {/* Top Label */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono text-[11px] tracking-widest uppercase">
                    <Film className="w-3 h-3 text-blue-400" />
                    <span>AI VISUAL PRODUCTION / 2026</span>
                  </div>

                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-neutral-300 hover:text-white transition-colors"
                    title={isPlaying ? 'Pause Reel' : 'Play Reel'}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Bottom Slide Caption */}
                <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col gap-2 p-4 rounded-xl bg-black/75 backdrop-blur-md border border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-blue-400 font-semibold tracking-wider uppercase">
                      {currentSlide.tag}
                    </span>
                    <span className="text-xs text-neutral-500 font-mono">
                      {activeSlide + 1} / {reelSlides.length}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-white font-display">
                    {currentSlide.title}
                  </p>
                </div>
              </div>

              {/* Reel Progress / Controls */}
              <div className="p-3 bg-neutral-950 border-t border-white/10 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {reelSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    onClick={() => {
                      setActiveSlide(idx);
                      setIsPlaying(false);
                    }}
                    className={`flex-1 py-1.5 px-2 rounded text-[10px] font-mono tracking-tight transition-all whitespace-nowrap text-center ${
                      activeSlide === idx
                        ? 'bg-white text-black font-bold shadow'
                        : 'bg-neutral-900 text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200'
                    }`}
                  >
                    {slide.category}
                  </button>
                ))}
              </div>

            </div>

            {/* Decorative Corner Badge */}
            <div className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 p-3.5 rounded-xl bg-[#121216] border border-white/15 shadow-xl backdrop-blur-lg">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-semibold text-white">Full Production Studio</span>
                <span className="block text-[11px] text-neutral-400">From Brief to Broadcast Master</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
