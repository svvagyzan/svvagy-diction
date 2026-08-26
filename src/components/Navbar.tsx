import React from 'react';
import { Globe } from 'lucide-react';
import { LanguageAccent } from '../types';
import { DialectDropdown } from './DialectDropdown';

interface NavbarProps {
  selectedAccent: LanguageAccent;
  onSelectAccent: (accent: LanguageAccent) => void;
  isAnalyzing: boolean;
  onOpenAccentGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  selectedAccent,
  onSelectAccent,
  onOpenAccentGuide,
}) => {
  return (
    <header id="main-navbar" className="sticky top-0 z-30 w-full border-b border-[#1a1a1a] bg-[#080808]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-3 sm:px-8">
        <div className="flex items-center gap-3">
          <img 
            src="/logo.png" 
            alt="Custom Logo" 
            className="w-8 h-8 object-contain rounded-lg"
          />
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
              Svvagy <span className="text-blue-500">Diction</span>
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <DialectDropdown
            selectedAccent={selectedAccent}
            onSelectAccent={onSelectAccent}
            onOpenAccentGuide={onOpenAccentGuide}
          />
          <button
            id="btn-accent-guide"
            onClick={onOpenAccentGuide}
            title="View Accent & Dialect Rules"
            className="flex items-center gap-1.5 rounded-xl border border-[#242424] bg-[#101010] px-3 py-1.5 text-xs font-medium text-gray-300 hover:border-[#383838] hover:bg-[#161616] hover:text-white transition-all cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-blue-400" />
            <span className="hidden sm:inline">Guide</span>
          </button>
          <div className="hidden items-center gap-1.5 rounded-xl border border-[#1a1a1a] bg-[#0c0c0c] px-2.5 py-1.5 text-[11px] font-mono text-gray-400 lg:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
            <span>ENGINE READY</span>
          </div>
        </div>
      </div>
    </header>
  );
};