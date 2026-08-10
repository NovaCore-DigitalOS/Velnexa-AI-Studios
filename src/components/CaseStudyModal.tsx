import React from 'react';
import { X, Check, ArrowRight, Sparkles, Layers, Cpu, Tag, ExternalLink } from 'lucide-react';
import { PortfolioItem } from '../types/portfolio';

interface CaseStudyModalProps {
  project: PortfolioItem | null;
  onClose: () => void;
  onStartProject: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onStartProject,
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-fadeIn">
      {/* Modal Card */}
      <div className="relative w-full max-w-5xl bg-[#0d0d11] border border-white/20 rounded-3xl overflow-hidden shadow-2xl my-8">
        
        {/* Header / Sticky Bar */}
        <div className="sticky top-0 z-20 px-6 py-4 bg-[#0d0d11]/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 font-mono text-xs uppercase tracking-wider">
              {project.category}
            </span>
            <span className="hidden sm:inline text-xs text-neutral-400 font-mono">
              Client Type: {project.clientType}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white transition-colors"
            aria-label="Close case study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-10 space-y-10 max-h-[80vh] overflow-y-auto custom-scrollbar">
          
          {/* Main Hero Visual */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[16/9] bg-black">
            <img
              src={project.thumbnail}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Title & Overview */}
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl">
              {project.fullDescription}
            </p>
          </div>

          {/* Quick Details Chips */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 rounded-2xl bg-neutral-900/60 border border-white/10">
            <div>
              <span className="block text-xs font-mono uppercase text-neutral-500 mb-1">Services Delivered</span>
              <div className="flex flex-wrap gap-1.5">
                {project.services.map((srv) => (
                  <span key={srv} className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs text-neutral-200">
                    {srv}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-mono uppercase text-neutral-500 mb-1">AI Stack & Tools</span>
              <div className="flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span key={tool} className="px-2.5 py-1 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20 text-xs">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-mono uppercase text-neutral-500 mb-1">Target Channel</span>
              <span className="text-sm font-semibold text-white">4K Broadcast & Social Campaigns</span>
            </div>
          </div>

          {/* Before / After Comparison if available */}
          {project.beforeImage && project.afterImage && (
            <div className="space-y-4">
              <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-400" />
                <span>Transformation Comparison</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-xl overflow-hidden border border-white/10 bg-black p-3">
                  <span className="block font-mono text-xs text-neutral-400 mb-2">RAW INPUT ASSET</span>
                  <div className="aspect-[4/3] rounded-lg overflow-hidden">
                    <img
                      src={project.beforeImage}
                      alt="Before"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale"
                    />
                  </div>
                </div>

                <div className="rounded-xl overflow-hidden border border-white/20 bg-neutral-900 p-3">
                  <span className="block font-mono text-xs text-blue-400 mb-2">VELNXA AI PRODUCTION</span>
                  <div className="aspect-[4/3] rounded-lg overflow-hidden">
                    <img
                      src={project.afterImage}
                      alt="After"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Process Breakdown Steps */}
          {project.processSteps && project.processSteps.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-display font-bold text-white">
                Production Process
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {project.processSteps.map((step, idx) => (
                  <div key={idx} className="p-5 rounded-xl bg-neutral-900/50 border border-white/10">
                    <span className="block text-xs font-mono text-blue-400 font-bold mb-1">
                      {step.phase}
                    </span>
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      {step.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Gallery Assets Grid */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-display font-bold text-white">
                Campaign Gallery
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.gallery.map((img, idx) => (
                  <div key={idx} className="aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-black">
                    <img
                      src={img}
                      alt={`${project.title} gallery ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer CTA inside Modal */}
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-display font-bold text-lg text-white">
                Want a campaign like this for your product?
              </h4>
              <p className="text-xs text-neutral-400">
                We turn raw product files into high-converting visual assets within 5 business days.
              </p>
            </div>

            <button
              onClick={() => {
                onClose();
                onStartProject();
              }}
              className="px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors flex items-center gap-2 shrink-0"
            >
              <span>Start Similar Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
