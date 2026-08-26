import React, { useState, useRef } from 'react';
import { 
  Trash2, 
  Clipboard, 
  Sparkles, 
  Loader2, 
  AlertCircle, 
  FileText, 
  ChevronDown 
} from 'lucide-react';
import { GrammarIssue } from '../types';
import { SAMPLE_PRESETS } from '../data/accents';

interface InputTablePanelProps {
  text: string;
  onChangeText: (text: string) => void;
  issues: GrammarIssue[];
  isAnalyzing: boolean;
  onAnalyze: () => void;
  onSelectIssue?: (issue: GrammarIssue) => void;
  selectedIssueId?: string | null;
  onLoadPreset: (presetText: string, accentId?: string) => void;
}

export const InputTablePanel: React.FC<InputTablePanelProps> = ({
  text,
  onChangeText,
  issues,
  isAnalyzing,
  onAnalyze,
  onSelectIssue,
  selectedIssueId,
  onLoadPreset,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [showPresetsMenu, setShowPresetsMenu] = useState(false);
  const [viewMode, setViewMode] = useState<'editor' | 'highlight'>('editor');

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;

  const handlePasteFromClipboard = async () => {
    try {
      const clipText = await navigator.clipboard.readText();
      if (clipText) {
        onChangeText(clipText);
      }
    } catch (e) {
      console.warn('Clipboard read failed:', e);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (text.trim() && !isAnalyzing) {
        onAnalyze();
      }
    }
  };

  const renderHighlightedContent = () => {
    if (!text) {
      return <span className="text-gray-600 italic">No text provided to highlight.</span>;
    }
    const activeIssues = issues.filter(i => !i.dismissed);
    if (activeIssues.length === 0) {
      return <div className="whitespace-pre-wrap leading-relaxed text-gray-300 text-base font-light">{text}</div>;
    }
    const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(
      activeIssues.map(iss => `(${escapeRegExp(iss.original)})`).join('|'),
      'gi'
    );
    const parts = text.split(pattern);
    return (
      <div className="whitespace-pre-wrap text-base leading-relaxed font-light text-gray-300">
        {parts.map((part, index) => {
          if (!part) return null;
          const matchedIssue = activeIssues.find(
            iss => iss.original.toLowerCase() === part.toLowerCase()
          );
          if (matchedIssue) {
            const isSelected = selectedIssueId === matchedIssue.id;
            return (
              <span
                key={index}
                onClick={() => onSelectIssue && onSelectIssue(matchedIssue)}
                title={`${matchedIssue.type.toUpperCase()}: "${matchedIssue.original}" -> "${matchedIssue.suggestion}". ${matchedIssue.explanation}`}
                className={`border-b-2 border-red-500 bg-red-500/15 text-red-200 px-1 py-0.5 rounded cursor-pointer transition-all ${
                  isSelected ? 'ring-2 ring-red-400 font-medium' : 'hover:bg-red-500/25'
                }`}
              >
                {part}
              </span>
            );
          }
          return <span key={index}>{part}</span>;
        })}
      </div>
    );
  };

  return (
    <section id="input-table-panel" className="flex-1 flex flex-col border border-[#1a1a1a] rounded-xl bg-[#0a0a0a] overflow-hidden shadow-2xl">
      <div className="px-4 py-2.5 bg-[#111] border-b border-[#1a1a1a] flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
            Input Text Area
          </span>
          <span className="text-[10px] font-mono text-gray-600">
            {wordCount} Words • {charCount} Chars
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              id="btn-sample-presets"
              onClick={() => setShowPresetsMenu(!showPresetsMenu)}
              className="flex items-center gap-1 px-2.5 py-1 bg-[#161616] hover:bg-[#222] border border-[#262626] rounded-md text-[11px] font-medium text-gray-300 transition-colors cursor-pointer"
            >
              <FileText className="h-3 w-3 text-blue-400" />
              <span>Samples</span>
              <ChevronDown className="h-3 w-3 opacity-60" />
            </button>
            {showPresetsMenu && (
              <div
                id="preset-dropdown-menu"
                className="absolute right-0 top-full mt-1.5 z-40 w-64 rounded-xl border border-[#222] bg-[#121212] p-1.5 shadow-2xl ring-1 ring-black"
              >
                <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                  Select Example Text
                </div>
                {SAMPLE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => {
                      onLoadPreset(preset.text, preset.intendedAccent);
                      setShowPresetsMenu(false);
                    }}
                    className="flex w-full flex-col rounded-lg px-2.5 py-1.5 text-left text-xs text-gray-300 hover:bg-[#222] hover:text-white transition-colors cursor-pointer"
                  >
                    <span className="font-medium text-white">{preset.title}</span>
                    <span className="text-[10px] text-gray-500">{preset.category}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          {issues.length > 0 && (
            <div className="flex rounded-md border border-[#222] bg-[#050505] p-0.5 text-xs">
              <button
                id="btn-view-editor"
                onClick={() => setViewMode('editor')}
                className={`rounded px-2 py-0.5 text-[11px] font-medium transition-all cursor-pointer ${
                  viewMode === 'editor'
                    ? 'bg-[#222] text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Editor
              </button>
              <button
                id="btn-view-highlight"
                onClick={() => setViewMode('highlight')}
                className={`flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium transition-all cursor-pointer ${
                  viewMode === 'highlight'
                    ? 'bg-red-950 text-red-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <span>Markers ({issues.filter(i => !i.dismissed).length})</span>
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="relative flex-1 p-5 overflow-y-auto min-h-55 bg-[#0a0a0a]">
        {viewMode === 'editor' ? (
          <textarea
            ref={textareaRef}
            id="main-input-textarea"
            value={text}
            onChange={(e) => onChangeText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type or paste your text here to begin refining..."
            className="w-full h-full min-h-50 resize-none bg-transparent font-sans text-base leading-relaxed font-light text-gray-300 placeholder:text-gray-600 focus:outline-none selection:bg-blue-600/30 selection:text-white"
          />
        ) : (
          <div id="highlighted-input-view">
            {renderHighlightedContent()}
          </div>
        )}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-[#121212]/90 p-1 rounded-lg border border-[#222] shadow-lg backdrop-blur-sm">
          <button
            id="btn-paste-clipboard"
            onClick={handlePasteFromClipboard}
            title="Paste from clipboard"
            className="flex items-center gap-1 rounded px-2 py-1 text-[11px] text-gray-300 hover:bg-[#222] hover:text-white transition-colors cursor-pointer"
          >
            <Clipboard className="h-3 w-3 text-blue-400" />
            <span>Paste</span>
          </button>
          {text.length > 0 && (
            <button
              id="btn-clear-text"
              onClick={() => onChangeText('')}
              title="Clear input text"
              className="flex items-center gap-1 rounded px-2 py-1 text-[11px] text-gray-400 hover:bg-red-950/60 hover:text-red-400 transition-colors cursor-pointer"
            >
              <Trash2 className="h-3 w-3" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>
      <div className="border-t border-[#1a1a1a] bg-[#080808] px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] text-gray-500 font-mono">
          <span className="hidden sm:inline">Ctrl + Enter to check</span>
          {issues.length > 0 && (
            <span className="flex items-center gap-1 text-red-400 font-medium">
              <AlertCircle className="h-3 w-3" />
              {issues.filter(i => !i.dismissed).length} flagged
            </span>
          )}
        </div>
        <button
          id="btn-analyze-grammar"
          disabled={!text.trim() || isAnalyzing}
          onClick={onAnalyze}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            !text.trim() || isAnalyzing
              ? 'bg-[#1a1a1a] text-gray-500 opacity-50 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20 active:scale-95'
          }`}
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" />
              <span>Check Grammar</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};