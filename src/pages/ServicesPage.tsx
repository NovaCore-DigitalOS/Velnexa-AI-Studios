import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Video, Camera, User, Smile, Film, Image as ImageIcon, Sparkles, CheckCircle2 } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { PageMeta } from '../components/PageMeta';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Video,
  Camera,
  User,
  Smile,
  Film,
  ImageIcon,
};

export const ServicesPage: React.FC = () => {
  const navigate = useNavigate();
  const serviceList = Object.values(servicesData);

  return (
    <>
      <PageMeta
        title="AI Creative Services & Capabilities"
        description="Explore our full spectrum of AI creative services: AI product videos, AI photography, UGC ads, spokesperson avatars, cartoon animations, and precision image editing."
      />

      <div className="pt-28 pb-24 bg-[#08080a] min-h-screen text-neutral-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Header */}
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs font-mono font-semibold tracking-widest text-neutral-300 uppercase">
                STUDIO SERVICES
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight">
              CREATIVE PRODUCTION, <br />
              <span className="bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
                POWERED BY AI.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
              We combine specialized generative AI pipelines with human creative direction, cinema lighting, sound scoring, and broadcast color grading.
            </p>
          </div>

          {/* Services List Grid */}
          <div className="space-y-12">
            {serviceList.map((service, index) => {
              const IconComp = iconMap[service.iconName] || Video;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={service.slug}
                  className={`p-6 sm:p-10 rounded-3xl border border-white/10 bg-neutral-900/60 hover:border-white/25 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                    isEven ? '' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Service Text Column */}
                  <div className={`lg:col-span-7 space-y-6 ${isEven ? '' : 'lg:order-2'}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-semibold tracking-widest text-blue-400 uppercase">
                        {service.eyebrow}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-white">
                      {service.title}
                    </h2>

                    <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                      {service.heroSubtext}
                    </p>

                    {/* Deliverables List */}
                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-mono uppercase text-neutral-500 block">
                        Core Capabilities
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-300">
                        {service.deliverables.slice(0, 4).map((deliv, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                            <span>{deliv}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-4 flex flex-wrap items-center gap-4">
                      <button
                        onClick={() => navigate(`/services/${service.slug}`)}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors"
                      >
                        <span>Explore {service.title}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => navigate('/contact')}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-800 border border-white/10 text-white font-medium text-xs hover:bg-neutral-700 transition-colors"
                      >
                        <span>Start a Project</span>
                      </button>
                    </div>
                  </div>

                  {/* Service Card Visual Highlight */}
                  <div className={`lg:col-span-5 ${isEven ? '' : 'lg:order-1'}`}>
                    <div className="p-6 rounded-2xl bg-neutral-950 border border-white/10 space-y-4">
                      <h3 className="text-sm font-mono text-neutral-400 uppercase tracking-wider">
                        Key Advantages
                      </h3>
                      <div className="space-y-3">
                        {service.capabilities.map((cap, i) => (
                          <div key={i} className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                            <span className="text-xs font-bold text-white block">{cap.title}</span>
                            <span className="text-[11px] text-neutral-400 leading-normal block">{cap.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </>
  );
};
