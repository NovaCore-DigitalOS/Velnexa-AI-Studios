import React from 'react';
import { ArrowLeft, Film } from 'lucide-react';

interface NotFoundViewProps {
  onBackHome: () => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ onBackHome }) => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-neutral-900 border border-white/10 flex items-center justify-center text-blue-400">
        <Film className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block">
          404 — FRAME NOT FOUND
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-white">
          Looks Like This Frame Doesn't Exist.
        </h1>
        <p className="text-sm text-neutral-400 max-w-md mx-auto">
          The project URL or page parameter you requested is unavailable or has been relocated.
        </p>
      </div>

      <button
        onClick={onBackHome}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors shadow-lg"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back Home</span>
      </button>
    </div>
  );
};
