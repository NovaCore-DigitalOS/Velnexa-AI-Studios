import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Film, Sparkles } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <>
      <PageMeta
        title="Page Not Found | Velnxa AI Studios"
        description="The page you are looking for does not exist or has been moved."
      />

      <div className="min-h-screen pt-28 pb-20 bg-[#08080a] flex items-center justify-center text-center px-4">
        <div className="max-w-md space-y-6">
          
          <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 mx-auto">
            <Film className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest block font-semibold">
              404 ERROR
            </span>
            <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              Looks Like This Frame Doesn't Exist.
            </h1>
            <p className="text-sm text-neutral-400 leading-relaxed">
              The page you're looking for may have moved or no longer exists.
            </p>
          </div>

          <div className="pt-4 flex items-center justify-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors shadow-lg"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back Home →</span>
            </button>
          </div>

        </div>
      </div>
    </>
  );
};
