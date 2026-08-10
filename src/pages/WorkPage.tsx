import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Sparkles, Eye, Play, ArrowRight, Layers, ShieldCheck, Briefcase } from 'lucide-react';
import { portfolioItems } from '../data/portfolioData';
import { PortfolioCategory, PortfolioItem, PortfolioSource } from '../types/portfolio';
import { PageMeta } from '../components/PageMeta';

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

export const WorkPage: React.FC = () => {
  const navigate = useNavigate();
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
        searchQuery.trim() === '' ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.clientName && item.clientName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.tools.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.services.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSource && matchesSearch;
    });
  }, [selectedCategory, selectedSource, searchQuery]);

  return (
    <>
      <PageMeta
        title="Selected AI Visual Work | Portfolio"
        description="Explore our portfolio of AI powered commercials, product photography, UGC video ads, spokesperson avatars, and creative campaigns produced by Velnxa AI Studios."
      />

      <div className="pt-28 pb-24 bg-[#08080a] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Header */}
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs font-mono font-semibold tracking-widest text-neutral-300 uppercase">
                STUDIO PORTFOLIO
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight">
              SELECTED WORK
            </h1>

            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
              A curated archive of AI visual production — featuring live client campaigns, commercial ads, and high-fidelity studio concept explorations.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="space-y-6 pt-4 border-t border-white/10">
            
            {/* Top Level Source Filter (Client Work vs Concept) */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex p-1 rounded-full bg-neutral-900 border border-white/10">
                <button
                  onClick={() => setSelectedSource('All')}
                  className={`px-5 py-2 rounded-full text-xs font-mono transition-all ${
                    selectedSource === 'All'
                      ? 'bg-white text-black font-bold shadow'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  All Projects ({portfolioItems.length})
                </button>
                <button
                  onClick={() => setSelectedSource('client-provided')}
                  className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-mono transition-all ${
                    selectedSource === 'client-provided'
                      ? 'bg-emerald-500 text-black font-bold shadow'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Client Work ({portfolioItems.filter(i => i.source === 'client-provided').length})</span>
                </button>
                <button
                  onClick={() => setSelectedSource('concept')}
                  className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-mono transition-all ${
                    selectedSource === 'concept'
                      ? 'bg-blue-500 text-white font-bold shadow'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Studio Concepts ({portfolioItems.filter(i => i.source === 'concept').length})</span>
                </button>
              </div>

              {/* Search Box */}
              <div className="relative min-w-[260px] flex-1 sm:flex-initial">
                <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search brand, category, or tool..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-neutral-900 border border-white/10 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-mono transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-white/20 text-white border border-white/40 font-bold'
                      : 'bg-neutral-900/80 text-neutral-400 border border-white/5 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>

          {/* Portfolio Grid */}
          {filteredItems.length === 0 ? (
            <div className="text-center py-20 rounded-3xl border border-white/10 bg-neutral-900/50 space-y-4">
              <p className="text-neutral-400 font-mono text-sm">No projects found matching your criteria.</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedSource('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-full bg-white/10 text-xs text-white hover:bg-white/20 transition-colors font-mono"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/work/${item.slug}`)}
                  className="group relative rounded-2xl overflow-hidden border border-white/10 bg-neutral-900/80 hover:border-white/30 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between shadow-xl"
                >
                  {/* Media Thumbnail */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />

                    {/* Source Badge & Category Tag */}
                    <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono font-semibold text-neutral-200 uppercase">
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

                    {/* Video Indicator */}
                    {item.videoUrl && (
                      <div className="absolute bottom-3 right-3 z-10 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </div>
                    )}

                    {/* Hover Overlay Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-xs z-10">
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black font-semibold text-xs shadow-2xl">
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Case Study</span>
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      {item.clientName && (
                        <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block">
                          {item.clientName}
                        </span>
                      )}
                      <h3 className="text-lg font-display font-bold text-white group-hover:text-blue-400 transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-neutral-400 leading-relaxed line-clamp-2">
                        {item.shortDescription}
                      </p>
                    </div>

                    {/* Key Metrics if available */}
                    {item.metrics && item.metrics.length > 0 && (
                      <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-white/5 border border-white/5 text-center">
                        {item.metrics.map((m, idx) => (
                          <div key={idx} className="space-y-0.5">
                            <span className="text-xs font-mono font-bold text-emerald-400 block">{m.value}</span>
                            <span className="text-[9px] font-mono text-neutral-500 uppercase block truncate">{m.label}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Footer Tags */}
                    <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1">
                        {item.services.slice(0, 2).map((srv) => (
                          <span
                            key={srv}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-neutral-400 border border-white/5"
                          >
                            {srv}
                          </span>
                        ))}
                      </div>

                      <div className="text-xs font-mono text-neutral-400 group-hover:text-white flex items-center gap-1 transition-colors">
                        <span>Explore</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}

          {/* Bottom CTA Banner */}
          <div className="pt-12">
            <div className="p-8 sm:p-12 rounded-3xl bg-neutral-900 border border-white/15 text-center space-y-6">
              <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-white">
                Ready to Create High-Performing Visual Assets for Your Brand?
              </h2>
              <p className="text-sm text-neutral-400 max-w-xl mx-auto">
                Tell us about your product or campaign goals. We’ll curate custom visual moodboards and a tailored production proposal within 24 hours.
              </p>
              <button
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors shadow-xl"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};
