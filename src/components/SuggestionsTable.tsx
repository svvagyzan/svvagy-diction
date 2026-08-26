import React, { useState } from 'react';
import { 
  Check, 
  X, 
  Sparkles, 
  Search 
} from 'lucide-react';
import { GrammarIssue, IssueType } from '../types';

interface SuggestionsTableProps {
  issues: GrammarIssue[];
  onAcceptIssue: (issue: GrammarIssue) => void;
  onDismissIssue: (issue: GrammarIssue) => void;
  onAcceptAll: () => void;
  selectedIssueId?: string | null;
  onSelectIssue?: (issue: GrammarIssue) => void;
}

export const SuggestionsTable: React.FC<SuggestionsTableProps> = ({
  issues,
  onAcceptIssue,
  onDismissIssue,
  onAcceptAll,
  selectedIssueId,
  onSelectIssue,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const activeIssues = issues.filter((i) => !i.dismissed);

  const filteredIssues = activeIssues.filter((issue) => {
    const matchesFilter =
      selectedFilter === 'all' ||
      issue.type.toLowerCase() === selectedFilter.toLowerCase();
    const matchesSearch =
      searchQuery === '' ||
      issue.original.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.suggestion.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.explanation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getBorderColor = (type: IssueType) => {
    switch (type) {
      case 'grammar':
        return 'border-red-500';
      case 'spelling':
        return 'border-orange-500';
      case 'accent':
      case 'style':
      case 'word_choice':
        return 'border-blue-500';
      case 'punctuation':
        return 'border-gray-600';
      default:
        return 'border-gray-600';
    }
  };

  const getBadgeConfig = (type: IssueType) => {
    switch (type) {
      case 'grammar':
        return { label: 'CRITICAL', style: 'bg-red-950 text-red-400' };
      case 'spelling':
        return { label: 'TYPO', style: 'bg-orange-950 text-orange-400' };
      case 'accent':
        return { label: 'DIALECT', style: 'bg-blue-950 text-blue-400' };
      case 'style':
      case 'word_choice':
        return { label: 'STYLE', style: 'bg-blue-950 text-blue-400' };
      case 'punctuation':
        return { label: 'MINOR', style: 'bg-gray-800 text-gray-400' };
      default:
        return { label: 'SUGGESTION', style: 'bg-gray-800 text-gray-400' };
    }
  };

  return (
    <div id="suggestions-table-section" className="h-full flex flex-col border border-[#1a1a1a] rounded-xl bg-[#0a0a0a] overflow-hidden shadow-2xl">
      <div className="px-4 py-3 bg-[#111] border-b border-[#1a1a1a] flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
          Suggestions & Explanations
        </span>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1c1c1c] text-gray-400 border border-[#2a2a2a]">
          {activeIssues.length} ISSUES
        </span>
      </div>
      <div className="p-3 border-b border-[#1a1a1a] bg-[#0c0c0c] flex flex-col gap-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-500" />
          <input
            id="search-suggestions-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search word or rule..."
            className="w-full rounded-md border border-[#222] bg-[#121212] py-1 pl-8 pr-2.5 text-xs text-gray-300 placeholder:text-gray-600 focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1">
          {[
            { id: 'all', label: 'All' },
            { id: 'grammar', label: 'Grammar' },
            { id: 'spelling', label: 'Spelling' },
            { id: 'accent', label: 'Dialect' },
            { id: 'punctuation', label: 'Punctuation' },
            { id: 'style', label: 'Style' },
          ].map((tab) => (
            <button
              key={tab.id}
              id={`filter-tab-${tab.id}`}
              onClick={() => setSelectedFilter(tab.id)}
              className={`rounded px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                selectedFilter === tab.id
                  ? 'bg-[#222] text-white border border-[#333]'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-75 max-h-140">
        {filteredIssues.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8 text-center text-gray-600">
            <Sparkles className="h-6 w-6 text-gray-700 mb-2" />
            <p className="text-xs font-medium text-gray-400">
              {issues.length === 0
                ? 'No issues detected'
                : 'No suggestions match filter'}
            </p>
            <p className="text-[11px] text-gray-600 max-w-xs mt-1">
              {issues.length === 0
                ? 'Your text appears accurate according to selected dialect rules.'
                : 'Clear search or select "All" to view all suggestions.'}
            </p>
          </div>
        ) : (
          filteredIssues.map((issue) => {
            const isSelected = selectedIssueId === issue.id;
            const badge = getBadgeConfig(issue.type);
            const borderCls = getBorderColor(issue.type);
            return (
              <div
                key={issue.id}
                id={`suggestion-card-${issue.id}`}
                onClick={() => onSelectIssue && onSelectIssue(issue)}
                className={`p-4 rounded-lg bg-[#121212] border-l-4 ${borderCls} transition-all cursor-pointer ${
                  isSelected ? 'ring-1 ring-blue-500 bg-[#161616]' : 'hover:bg-[#151515]'
                }`}
              >
                <div className="flex justify-between items-start mb-1.5">
                  <span className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">
                    {issue.type.replace('_', ' ')}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${badge.style}`}>
                    {badge.label}
                  </span>
                </div>
                <p className="text-sm text-gray-300">
                  Replace <span className="text-red-400 line-through font-mono">{issue.original}</span> with <span className="text-green-400 font-semibold font-mono">{issue.suggestion}</span>
                </p>
                <p className="mt-2 text-xs text-gray-500 italic leading-relaxed">
                  {issue.explanation}
                </p>
                <div className="mt-3 flex items-center justify-end gap-2 pt-2 border-t border-[#1a1a1a]">
                  <button
                    id={`btn-dismiss-${issue.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onDismissIssue(issue);
                    }}
                    className="flex items-center gap-1 px-2 py-1 rounded text-[10px] text-gray-500 hover:text-gray-300 hover:bg-[#1c1c1c] transition-colors cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                    <span>Dismiss</span>
                  </button>
                  <button
                    id={`btn-accept-${issue.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onAcceptIssue(issue);
                    }}
                    className="flex items-center gap-1 px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    <Check className="h-3 w-3" />
                    <span>Accept</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
      <div className="p-4 border-t border-[#1a1a1a] bg-[#080808]">
        <button
          id="btn-fix-all-issues"
          disabled={activeIssues.length === 0}
          onClick={onAcceptAll}
          className="w-full py-2.5 bg-white text-black font-bold text-xs rounded-lg hover:bg-gray-200 disabled:opacity-40 disabled:hover:bg-white disabled:cursor-not-allowed transition-colors cursor-pointer tracking-wider uppercase"
        >
          Fix All Issues ({activeIssues.length})
        </button>
      </div>
    </div>
  );
};