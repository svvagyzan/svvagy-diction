import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, BookOpen, Search } from 'lucide-react';
import { LANGUAGE_ACCENTS } from '../data/accents';
import { LanguageAccent } from '../types';

interface DialectDropdownProps {
  selectedAccent: LanguageAccent;
  onSelectAccent: (accent: LanguageAccent) => void;
  onOpenAccentGuide: () => void;
}

export const DialectDropdown: React.FC<DialectDropdownProps> = ({
  selectedAccent,
  onSelectAccent,
  onOpenAccentGuide,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const filteredAccents = LANGUAGE_ACCENTS.filter(
    (acc) =>
      acc.name.toLowerCase().includes(search.toLowerCase()) ||
      acc.region.toLowerCase().includes(search.toLowerCase()) ||
      acc.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative" ref={dropdownRef} id="custom-dialect-dropdown">
      <button
        id="btn-toggle-dialect-dropdown"
        type="button"
        onClick={() => {
          setIsOpen(!isOpen);
          setSearch('');
        }}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={`flex items-center gap-2.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer ${
          isOpen
            ? 'border-blue-500/80 bg-[#151a24] text-white shadow-lg shadow-blue-950/30 ring-1 ring-blue-500/30'
            : 'border-[#242424] bg-[#101010] text-gray-200 hover:border-[#383838] hover:bg-[#161616] hover:text-white'
        }`}
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#1c1c1c] text-sm shrink-0 border border-[#2a2a2a]">
          {selectedAccent.flag}
        </span>
        <div className="flex flex-col text-left">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-xs text-white leading-none">
              {selectedAccent.name}
            </span>
            <span className="hidden sm:inline-block rounded bg-[#1e1e1e] px-1.5 py-0.2 text-[9px] font-mono text-gray-400 border border-[#2e2e2e] leading-tight">
              {selectedAccent.id.split('-')[1] || selectedAccent.id}
            </span>
          </div>
        </div>
        <ChevronDown
          className={`h-3.5 w-3.5 text-gray-400 transition-transform duration-200 ml-0.5 ${
            isOpen ? 'rotate-180 text-blue-400' : 'group-hover:text-gray-200'
          }`}
        />
      </button>
      {isOpen && (
        <div
          id="dialect-dropdown-menu"
          role="listbox"
          className="absolute right-0 top-full z-50 mt-2 w-72 sm:w-80 rounded-2xl border border-[#262626] bg-[#0c0c0c]/98 p-2 shadow-2xl shadow-black/90 backdrop-blur-xl animate-in fade-in-0 zoom-in-95 duration-150"
        >
          <div className="mb-2 px-1 pt-1">
            <div className="flex items-center justify-between pb-1.5 px-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Target Dialect Rules
              </span>
              <span className="text-[9px] font-mono text-blue-400 bg-blue-950/60 px-1.5 py-0.2 rounded border border-blue-800/40">
                8 REGIONS
              </span>
            </div>
            <div className="relative mt-1">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-500" />
              <input
                id="search-dialect-input"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter dialect or country..."
                autoFocus
                className="w-full rounded-lg border border-[#222] bg-[#141414] py-1.5 pl-8 pr-2.5 text-xs text-gray-200 placeholder:text-gray-600 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/40"
              />
            </div>
          </div>
          <div className="max-h-64 space-y-1 overflow-y-auto pr-0.5 custom-scrollbar">
            {filteredAccents.length === 0 ? (
              <div className="p-4 text-center text-xs text-gray-500">
                No matching dialects found
              </div>
            ) : (
              filteredAccents.map((accent) => {
                const isSelected = selectedAccent.id === accent.id;
                return (
                  <button
                    key={accent.id}
                    id={`dialect-option-${accent.id}`}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onSelectAccent(accent);
                      setIsOpen(false);
                    }}
                    className={`group flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-[#151c2c] text-white border border-blue-500/40 shadow-sm'
                        : 'hover:bg-[#181818] text-gray-300 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-base transition-transform group-hover:scale-105 ${
                          isSelected
                            ? 'border-blue-500/50 bg-[#1d273d] shadow-sm'
                            : 'border-[#262626] bg-[#161616]'
                        }`}
                      >
                        {accent.flag}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`truncate text-xs font-semibold ${
                              isSelected ? 'text-blue-300' : 'text-gray-200 group-hover:text-white'
                            }`}
                          >
                            {accent.name}
                          </span>
                          <span className="text-[10px] text-gray-500 font-mono">
                            {accent.id}
                          </span>
                        </div>
                        <p className="truncate text-[11px] text-gray-500 group-hover:text-gray-400">
                          {accent.region} • {accent.spellingRules[0] || 'Standard rules'}
                        </p>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm ml-2">
                        <Check className="h-3 w-3 stroke-3" />
                      </div>
                    )}
                  </button>
                );
              })
            )}
          </div>
          <div className="mt-2 border-t border-[#1e1e1e] pt-2 px-1">
            <button
              id="btn-view-all-dialect-rules"
              type="button"
              onClick={() => {
                setIsOpen(false);
                onOpenAccentGuide();
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-medium text-gray-400 hover:bg-[#1a1a1a] hover:text-white transition-colors cursor-pointer"
            >
              <BookOpen className="h-3 w-3 text-blue-400" />
              <span>Explore all dialect rules & examples</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};