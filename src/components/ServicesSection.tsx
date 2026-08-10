import React, { useState } from 'react';
import { ArrowRight, Sparkles, Video, Camera, User, Smile, Image as ImageIcon, Film, Check } from 'lucide-react';
import { serviceCards } from '../data/portfolioData';
import { ServiceItem } from '../types/portfolio';

interface ServicesSectionProps {
  onStartProjectForService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onStartProjectForService }) => {
  const [expandedService, setExpandedService] = useState<string | null>(null);

  const getIcon = (num: string) => {
    switch (num) {
      case '01': return <Video className="w-5 h-5 text-blue-400" />;
      case '02': return <Camera className="w-5 h-5 text-indigo-400" />;
      case '03': return <Film className="w-5 h-5 text-sky-400" />;
      case '04': return <User className="w-5 h-5 text-emerald-400" />;
      case '05': return <Smile className="w-5 h-5 text-amber-400" />;
      case '06': return <ImageIcon className="w-5 h-5 text-purple-400" />;
      default: return <Sparkles className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#08080a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-xs font-mono font-medium tracking-widest text-neutral-300 uppercase">
              Production Capabilities
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            What We Create
          </h2>
          <p className="mt-4 text-base text-neutral-400">
            Six specialized AI production workflows designed to transform physical products into audience-grabbing visual campaigns.
          </p>
        </div>

        {/* 6 Premium Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceCards.map((srv) => {
            const isExpanded = expandedService === srv.id;

            return (
              <div
                key={srv.id}
                className={`group relative rounded-2xl bg-neutral-900/50 border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                  isExpanded
                    ? 'border-white/40 bg-neutral-900/90 shadow-2xl'
                    : 'border-white/10 hover:border-white/25 hover:-translate-y-1'
                }`}
              >
                {/* Top Image Banner */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e12] via-black/40 to-transparent" />

                  {/* Top Number Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-black/70 backdrop-blur-md border border-white/20 flex items-center justify-center font-mono font-bold text-xs text-white">
                      {srv.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="absolute top-4 right-4 p-2 rounded-lg bg-black/70 backdrop-blur-md border border-white/20">
                    {getIcon(srv.number)}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-xs font-mono text-blue-400 font-semibold tracking-wider uppercase">
                      {srv.tagline}
                    </span>
                    <h3 className="text-2xl font-display font-bold text-white mt-1">
                      {srv.title}
                    </h3>
                    <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
                      {srv.description}
                    </p>
                  </div>

                  {/* Sub-services Tags */}
                  <div className="pt-4 border-t border-white/10 space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {srv.subServices.slice(0, isExpanded ? srv.subServices.length : 3).map((sub) => (
                        <span
                          key={sub}
                          className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[11px] font-mono text-neutral-300"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>

                    {!isExpanded && srv.subServices.length > 3 && (
                      <button
                        onClick={() => setExpandedService(srv.id)}
                        className="text-xs text-neutral-400 hover:text-white font-mono underline"
                      >
                        + View all {srv.subServices.length} sub-capabilities
                      </button>
                    )}

                    {isExpanded && (
                      <div className="space-y-2 pt-2 border-t border-white/5">
                        <span className="block text-[10px] font-mono uppercase text-neutral-500">Key Highlights</span>
                        {srv.featuredCapabilities.map((cap) => (
                          <div key={cap} className="flex items-center gap-2 text-xs text-neutral-300">
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>{cap}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Card Action Buttons */}
                  <div className="pt-4 flex items-center justify-between gap-3">
                    <button
                      onClick={() => onStartProjectForService(srv.title)}
                      className="w-full py-2.5 px-4 rounded-full bg-white text-black font-semibold text-xs transition-all hover:bg-neutral-200 flex items-center justify-center gap-2"
                    >
                      <span>Explore & Request Brief</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
