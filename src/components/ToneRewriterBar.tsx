import React from 'react';
import { 
  Briefcase, 
  Coffee, 
  GraduationCap, 
  Zap, 
  Building, 
  Sparkles, 
  Loader2, 
  Sliders 
} from 'lucide-react';
import { TONE_OPTIONS } from '../data/accents';
import { ToneType } from '../types';

interface ToneRewriterBarProps {
  onRewriteTone: (tone: ToneType) => void;
  isRewriting: boolean;
  activeTone: ToneType | null;
  hasText: boolean;
}

export const ToneRewriterBar: React.FC<ToneRewriterBarProps> = ({
  onRewriteTone,
  isRewriting,
  activeTone,
  hasText,
}) => {
  const getIcon = (id: ToneType) => {
    switch (id) {
      case 'formal':
        return <Briefcase className="h-3 w-3" />;
      case 'casual':
        return <Coffee className="h-3 w-3" />;
      case 'academic':
        return <GraduationCap className="h-3 w-3" />;
      case 'concise':
        return <Zap className="h-3 w-3" />;
      case 'professional':
        return <Building className="h-3 w-3" />;
      case 'creative':
        return <Sparkles className="h-3 w-3" />;
      default:
        return <Sparkles className="h-3 w-3" />;
    }
  };

  return (
    <div id="tone-rewriter-bar" className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl">
      <div className="flex items-center gap-2 self-start sm:self-auto">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#161616] text-blue-400 border border-[#222]">
          <Sliders className="h-3 w-3" />
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
          Tone & Style
        </span>
      </div>
      <div className="flex flex-wrap items-center bg-[#121212] p-1 rounded-lg border border-[#222] max-w-full overflow-x-auto gap-1">
        {TONE_OPTIONS.map((tone) => {
          const isActive = activeTone === tone.id;
          return (
            <button
              key={tone.id}
              id={`btn-tone-${tone.id}`}
              disabled={!hasText || isRewriting}
              onClick={() => onRewriteTone(tone.id)}
              title={tone.description}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm font-semibold'
                  : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'
              } ${(!hasText || isRewriting) ? 'opacity-40 cursor-not-allowed' : 'active:scale-95'}`}
            >
              {isRewriting && isActive ? (
                <Loader2 className="h-3 w-3 animate-spin text-white" />
              ) : (
                <span className={isActive ? 'text-white' : 'text-gray-400'}>
                  {getIcon(tone.id)}
                </span>
              )}
              <span>{tone.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};