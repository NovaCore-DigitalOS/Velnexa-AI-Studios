import React, { useState, useMemo } from 'react';
import { ArrowRight, Search, Filter, Sparkles, Eye, Play, Layers, ShieldCheck, Briefcase } from 'lucide-react';
import { portfolioItems } from '../data/portfolioData';
import { PortfolioCategory, PortfolioItem, PortfolioSource } from '../types/portfolio';

interface FeaturedWorkProps {
  onSelectProject: (project: PortfolioItem) => void;
}

const categories: PortfolioCategory[] = [
  'All',
  'Commercials',
  'Product Video',
  'AI Photography',
  'UGC',
  'Spokesperson',
  'Cartoon',
  'Image Editing',
];

export const FeaturedWork: React.FC<FeaturedWorkProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [selectedSource, setSelectedSource] = useState<'All' | PortfolioSource>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    return portfolioItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSource =
        selectedSource === 'All' || item.source === selectedSource;
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.clientName && item.clientName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.services.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSource && matchesSearch;
    });
  }, [selectedCategory, selectedSource, searchQuery]);

  return (
    <section id="work" className="py-24 bg-[#08080a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs font-mono font-medium tracking-widest text-neutral-300 uppercase">
                Portfolio Showcase
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
              Selected Work
            </h2>
            <p className="mt-2 text-base text-neutral-400 max-w-xl">
              A selection of AI powered visual work across live client campaigns and high-fidelity studio production.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search campaigns..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-neutral-900 border border-white/10 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white/30 transition-colors"
            />
          </div>
        </div>

        {/* Source Filter & Category Pills */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setSelectedSource('All')}
              className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
                selectedSource === 'All'
                  ? 'bg-white text-black font-bold'
                  : 'bg-neutral-900 text-neutral-400 border border-white/10 hover:text-white'
              }`}
            >
              All Work
            </button>
            <button
              onClick={() => setSelectedSource('client-provided')}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
                selectedSource === 'client-provided'
                  ? 'bg-emerald-500 text-black font-bold'
                  : 'bg-neutral-900 text-neutral-400 border border-white/10 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Client Work</span>
            </button>
            <button
              onClick={() => setSelectedSource('concept')}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
                selectedSource === 'concept'
                  ? 'bg-blue-500 text-white font-bold'
                  : 'bg-neutral-900 text-neutral-400 border border-white/10 hover:text-white'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Studio Concepts</span>
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all duration-200 whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-white/20 text-white font-bold border border-white/30'
                    : 'bg-neutral-900/80 text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200 border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 p-8 rounded-2xl bg-neutral-900/40 border border-white/10">
            <p className="text-neutral-400 font-mono text-sm">
              No projects found matching your search filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedSource('All');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-full bg-white/10 text-white text-xs font-mono hover:bg-white/20 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectProject(item)}
                className="group cursor-pointer rounded-2xl overflow-hidden bg-neutral-900/60 border border-white/10 hover:border-white/30 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between shadow-xl"
              >
                {/* Card Media Container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  {/* Category & Source Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                    <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono font-semibold tracking-wider text-neutral-200 uppercase">
                      {item.category}
                    </span>

                    {item.source === 'client-provided' ? (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 backdrop-blur-md">
                        <ShieldCheck className="w-3 h-3 text-emerald-400" />
                        <span>Client Work</span>
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-[10px] font-mono font-semibold uppercase tracking-wider backdrop-blur-md">
                        Concept
                      </span>
                    )}
                  </div>

                  {/* Hover Overlay Eye Icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-xs">
                    <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                      <Eye className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    {item.clientName && (
                      <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block">
                        {item.clientName}
                      </span>
                    )}
                    <h3 className="text-xl font-display font-bold text-white group-hover:text-neutral-200 transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                      {item.shortDescription}
                    </p>
                  </div>

                  {/* Metrics preview if present */}
                  {item.metrics && item.metrics.length > 0 && (
                    <div className="flex items-center gap-2 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold">
                      <span>{item.metrics[0].value} {item.metrics[0].label}</span>
                    </div>
                  )}

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs font-mono text-neutral-500">
                      {item.clientType}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-white group-hover:text-blue-400 transition-colors">
                      <span>View Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
