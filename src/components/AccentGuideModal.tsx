import React, { useState } from 'react';
import { 
  X, 
  Globe, 
  Check, 
  Search, 
  SlidersHorizontal, 
  ShieldCheck, 
  Languages 
} from 'lucide-react';
import { LANGUAGE_ACCENTS } from '../data/accents';
import { LanguageAccent } from '../types';

interface AccentGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedAccent: LanguageAccent;
  onSelectAccent: (accent: LanguageAccent) => void;
}

export const AccentGuideModal: React.FC<AccentGuideModalProps> = ({
  isOpen,
  onClose,
  selectedAccent,
  onSelectAccent,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegionTab, setSelectedRegionTab] = useState<string>('all');
  const [activeViewMode, setActiveViewMode] = useState<'profiles' | 'matrix'>('profiles');

  if (!isOpen) return null;

  const regions = [
    { id: 'all', label: 'All Regions' },
    { id: 'North America', label: 'North America' },
    { id: 'Europe', label: 'Europe' },
    { id: 'Asia / Pacific', label: 'Asia & Oceania' },
    { id: 'Southeast Asia', label: 'Southeast Asia' },
  ];

  const filteredAccents = LANGUAGE_ACCENTS.filter((accent) => {
    const matchesSearch =
      accent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      accent.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
      accent.dialectNotes.toLowerCase().includes(searchQuery.toLowerCase()) ||
      accent.spellingRules.some((r) => r.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesRegion =
      selectedRegionTab === 'all' ||
      (selectedRegionTab === 'North America' && (accent.region.includes('America') || accent.region.includes('United States') || accent.region.includes('Canada'))) ||
      (selectedRegionTab === 'Europe' && accent.region.includes('Kingdom')) ||
      (selectedRegionTab === 'Asia / Pacific' && (accent.region.includes('Australia') || accent.region.includes('Zealand') || accent.region.includes('India'))) ||
      (selectedRegionTab === 'Southeast Asia' && (accent.region.includes('Singapore') || accent.region.includes('Indonesia')));
    return matchesSearch && matchesRegion;
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-5 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="accent-guide-modal"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-2xl border border-[#222] bg-[#0a0a0a] shadow-2xl shadow-black overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#1c1c1c] bg-[#111111] px-5 py-4 gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/25 shadow-sm shadow-blue-500/10">
              <Globe className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-white">
                  Linguistic Dialects & Standards Guide
                </h2>
                <span className="rounded bg-[#1c1c1c] px-2 py-0.5 text-[10px] font-mono font-semibold text-blue-400 border border-[#2c2c2c]">
                  8 STANDARDS
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                Configure grammatical nuances, orthography conventions, and regional spelling rules.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-center">
            <div className="flex rounded-lg border border-[#242424] bg-[#141414] p-0.5 text-xs">
              <button
                id="view-tab-profiles"
                type="button"
                onClick={() => setActiveViewMode('profiles')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                  activeViewMode === 'profiles'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                <Languages className="h-3 w-3" />
                <span>Dialects</span>
              </button>
              <button
                id="view-tab-matrix"
                type="button"
                onClick={() => setActiveViewMode('matrix')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                  activeViewMode === 'matrix'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                <SlidersHorizontal className="h-3 w-3" />
                <span>Comparison Matrix</span>
              </button>
            </div>
            <button
              id="btn-close-accent-modal"
              onClick={onClose}
              className="rounded-lg p-1.5 text-gray-400 hover:bg-[#1f1f1f] hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
        {activeViewMode === 'profiles' && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 border-b border-[#1a1a1a] bg-[#0d0d0d] px-5 py-3">
            <div className="relative min-w-60 flex-1 sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-500" />
              <input
                id="modal-search-dialect-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search rule (e.g. 'color', 'PUEBI', 'Oxford')..."
                className="w-full rounded-lg border border-[#242424] bg-[#141414] py-1.5 pl-9 pr-3 text-xs text-gray-200 placeholder:text-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap items-center gap-1">
              {regions.map((tab) => (
                <button
                  key={tab.id}
                  id={`filter-region-${tab.id}`}
                  onClick={() => setSelectedRegionTab(tab.id)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    selectedRegionTab === tab.id
                      ? 'bg-[#222] text-white border border-[#333]'
                      : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="flex-1 overflow-y-auto p-5 space-y-3.5 custom-scrollbar">
          {activeViewMode === 'profiles' ? (
            filteredAccents.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-12 text-center text-gray-600">
                <Globe className="h-8 w-8 text-gray-700 mb-2" />
                <p className="text-xs font-semibold text-gray-400">No matching dialect standards found</p>
                <p className="text-[11px] text-gray-600 mt-1">Try clearing your search query or switching regions.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {filteredAccents.map((accent) => {
                  const isSelected = selectedAccent.id === accent.id;
                  return (
                    <div
                      key={accent.id}
                      id={`accent-card-${accent.id}`}
                      onClick={() => onSelectAccent(accent)}
                      className={`group relative flex flex-col justify-between rounded-xl p-4 border transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'border-blue-500/70 bg-[#121926] shadow-lg shadow-blue-950/40 ring-1 ring-blue-500/30'
                          : 'border-[#1e1e1e] bg-[#101010] hover:border-[#2f2f2f] hover:bg-[#141414]'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2.5">
                            <div className={`flex h-8 w-8 items-center justify-center rounded-lg border text-lg ${
                              isSelected ? 'border-blue-500/40 bg-[#1c273e]' : 'border-[#262626] bg-[#161616]'
                            }`}>
                              {accent.flag}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <h3 className={`text-xs font-bold uppercase tracking-wider ${
                                  isSelected ? 'text-blue-300' : 'text-white'
                                }`}>
                                  {accent.name}
                                </h3>
                                <span className="text-[10px] font-mono text-gray-500">
                                  [{accent.id}]
                                </span>
                              </div>
                              <span className="text-[11px] text-gray-400">{accent.region}</span>
                            </div>
                          </div>
                          {isSelected ? (
                            <span className="inline-flex items-center gap-1 rounded bg-blue-950 px-2 py-0.5 text-[9px] font-mono font-bold text-blue-400 border border-blue-800/60 shadow-sm">
                              <Check className="h-2.5 w-2.5 stroke-3" />
                              ACTIVE
                            </span>
                          ) : (
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity rounded bg-[#1c1c1c] px-2 py-0.5 text-[9px] font-mono text-gray-400 border border-[#2a2a2a]">
                              SELECT
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-400 leading-relaxed line-clamp-2 mt-1">
                          {accent.dialectNotes}
                        </p>
                      </div>
                      <div className="mt-3 pt-3 border-t border-[#1a1a1a]">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-gray-500 block mb-1.5">
                          Enforced Spelling & Grammar Patterns:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {accent.spellingRules.map((rule, idx) => (
                            <span
                              key={idx}
                              className={`rounded px-2 py-0.5 text-[10px] font-mono border transition-colors ${
                                isSelected
                                  ? 'bg-[#182338] text-blue-200 border-blue-900/60'
                                  : 'bg-[#151515] text-gray-300 border-[#222] group-hover:border-[#2d2d2d]'
                              }`}
                            >
                              {rule}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl border border-[#1e1e1e] bg-[#101010] p-4">
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="h-4 w-4 text-blue-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                    Orthographic Comparison Matrix (Global Standards)
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-[#222] text-[10px] font-mono uppercase tracking-wider text-gray-500">
                        <th className="py-2 px-3">Category / Rule</th>
                        <th className="py-2 px-3 text-blue-400">US English (en-US)</th>
                        <th className="py-2 px-3 text-emerald-400">UK / Commonwealth (en-GB/AU/NZ)</th>
                        <th className="py-2 px-3 text-amber-400">Indonesian (id-ID)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1a1a1a] text-[11px] font-mono text-gray-300">
                      <tr>
                        <td className="py-2.5 px-3 font-sans font-medium text-gray-400">Vowel Endings</td>
                        <td className="py-2.5 px-3 text-gray-200">color, favor, honor, labor</td>
                        <td className="py-2.5 px-3 text-gray-200">colour, favour, honour, labour</td>
                        <td className="py-2.5 px-3 text-gray-500"> </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-sans font-medium text-gray-400">Verb Suffixes</td>
                        <td className="py-2.5 px-3 text-gray-200">organize, analyze, realize</td>
                        <td className="py-2.5 px-3 text-gray-200">organise, analyse, realise</td>
                        <td className="py-2.5 px-3 text-gray-200">menganalisis (baku KBBI)</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-sans font-medium text-gray-400">Transposition</td>
                        <td className="py-2.5 px-3 text-gray-200">center, theater, meter</td>
                        <td className="py-2.5 px-3 text-gray-200">centre, theatre, metre</td>
                        <td className="py-2.5 px-3 text-gray-200">pusat / meter</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-sans font-medium text-gray-400">Quotation Punctuation</td>
                        <td className="py-2.5 px-3 text-gray-200">"Inside quotes," she said.</td>
                        <td className="py-2.5 px-3 text-gray-200">'Outside quotes', she said.</td>
                        <td className="py-2.5 px-3 text-gray-200">"Tanda petik ganda," katanya.</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-sans font-medium text-gray-400">Standard Lexicon</td>
                        <td className="py-2.5 px-3 text-gray-200">apartment, elevator, truck</td>
                        <td className="py-2.5 px-3 text-gray-200">flat, lift, lorry</td>
                        <td className="py-2.5 px-3 text-gray-200">apartemen, lift, truk</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="border-t border-[#1c1c1c] bg-[#0c0c0c] px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Currently Configured:</span>
            <div className="flex items-center gap-1.5 rounded-lg bg-[#141414] border border-[#242424] px-2.5 py-1 text-xs">
              <span>{selectedAccent.flag}</span>
              <span className="font-semibold text-white">{selectedAccent.name}</span>
              <span className="text-[10px] font-mono text-blue-400">({selectedAccent.id})</span>
            </div>
          </div>
          <button
            id="btn-save-accent-modal"
            onClick={onClose}
            className="w-full sm:w-auto rounded-lg bg-blue-600 px-5 py-2 text-xs font-bold text-white hover:bg-blue-500 shadow-md shadow-blue-950 transition-colors cursor-pointer uppercase tracking-wider"
          >
            Apply Dialect Settings
          </button>
        </div>
      </div>
    </div>
  );
};