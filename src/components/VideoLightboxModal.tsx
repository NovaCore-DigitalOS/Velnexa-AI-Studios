import React from 'react';
import { X, Play, Volume2, VolumeX, Sparkles } from 'lucide-react';

interface VideoLightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export const VideoLightboxModal: React.FC<VideoLightboxModalProps> = ({
  isOpen,
  onClose,
  title = 'Velnxa AI Studios 2026 Showreel',
}) => {
  const [muted, setMuted] = React.useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-5xl bg-neutral-950 border border-white/20 rounded-3xl overflow-hidden shadow-2xl">
        
        {/* Header Bar */}
        <div className="p-4 px-6 border-b border-white/10 flex items-center justify-between bg-black/50">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="font-display font-bold text-sm text-white">{title}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMuted(!muted)}
              className="p-2 rounded-full bg-white/10 text-neutral-300 hover:text-white transition-colors"
              title={muted ? 'Unmute' : 'Mute'}
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 text-neutral-300 hover:text-white transition-colors"
              aria-label="Close Showreel"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player Display Container */}
        <div className="relative aspect-video w-full bg-black overflow-hidden flex items-center justify-center">
          <iframe
            src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&controls=1&modestbranding=1&rel=0"
            title={title}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Footer info */}
        <div className="p-4 px-6 bg-black text-center text-xs text-neutral-400 font-mono border-t border-white/10">
          VELNXA AI STUDIOS · 4K CINEMATIC PRODUCTION REEL
        </div>

      </div>
    </div>
  );
};
