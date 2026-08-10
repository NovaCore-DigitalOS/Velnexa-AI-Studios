import React, { useState, useRef, useCallback } from 'react';
import { Sliders, Sparkles, MoveHorizontal } from 'lucide-react';
import { beforeAfterPresets } from '../data/portfolioData';

export const BeforeAfterSlider: React.FC = () => {
  const [activePresetIndex, setActivePresetIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = beforeAfterPresets[activePresetIndex];

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <section className="py-24 bg-[#08080a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
            <Sliders className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-xs font-mono font-medium tracking-widest text-neutral-300 uppercase">
              Interactive Transformation
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            One Product. Infinite Possibilities.
          </h2>
          <p className="mt-4 text-base text-neutral-400">
            Drag the handle to see how Velnxa AI Studios elevates raw product files into luxury advertising assets.
          </p>
        </div>

        {/* Preset Selector Tabs */}
        <div className="flex items-center justify-center gap-3 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {beforeAfterPresets.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => {
                setActivePresetIndex(idx);
                setSliderPosition(50);
              }}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all whitespace-nowrap ${
                activePresetIndex === idx
                  ? 'bg-white text-black font-bold shadow-lg'
                  : 'bg-neutral-900 text-neutral-400 hover:bg-neutral-800 border border-white/10'
              }`}
            >
              {p.category}
            </button>
          ))}
        </div>

        {/* Comparison Slider Box */}
        <div className="max-w-4xl mx-auto">
          <div
            ref={containerRef}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/20 bg-black cursor-ew-resize select-none shadow-2xl"
          >
            {/* After Image (Background) */}
            <img
              src={preset.afterImage}
              alt={preset.afterLabel}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* After Label */}
            <div className="absolute bottom-4 right-4 z-10 px-3 py-1.5 rounded-lg bg-black/75 backdrop-blur-md border border-white/20 text-white font-mono text-xs font-bold tracking-wider">
              {preset.afterLabel}
            </div>

            {/* Before Image (Clipped Layer) */}
            <div
              className="absolute top-0 bottom-0 left-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={preset.beforeImage}
                alt={preset.beforeLabel}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none grayscale max-w-none"
                style={{
                  width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%',
                  height: '100%'
                }}
              />
              
              {/* Before Label */}
              <div className="absolute bottom-4 left-4 z-10 px-3 py-1.5 rounded-lg bg-black/75 backdrop-blur-md border border-white/20 text-neutral-300 font-mono text-xs font-bold tracking-wider">
                {preset.beforeLabel}
              </div>
            </div>

            {/* Draggable Divider Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)] z-20 flex items-center justify-center pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-10 h-10 rounded-full bg-white text-black border-2 border-black flex items-center justify-center shadow-2xl">
                <MoveHorizontal className="w-5 h-5 text-black" />
              </div>
            </div>

          </div>

          {/* Preset Description */}
          <div className="mt-6 p-4 rounded-xl bg-neutral-900/60 border border-white/10 text-center">
            <p className="text-sm text-neutral-300 font-medium">
              {preset.description}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
