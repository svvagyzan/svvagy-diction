import React, { useState } from 'react';
import { 
  Check, 
  Copy, 
  Sparkles, 
  RefreshCw, 
  Download, 
  ArrowRight 
} from 'lucide-react';
import { AnalysisSummary } from '../types';

interface CorrectedTablePanelProps {
  correctedText: string;
  originalText: string;
  summary?: AnalysisSummary | null;
  onReplaceInput: () => void;
  onShowToast: (message: string, type?: 'success' | 'info' | 'error') => void;
}

export const CorrectedTablePanel: React.FC<CorrectedTablePanelProps> = ({
  correctedText,
  summary,
  onReplaceInput,
  onShowToast,
}) => {
  const [copied, setCopied] = useState(false);
  const wordCount = correctedText.trim() ? correctedText.trim().split(/\s+/).length : 0;
  const charCount = correctedText.length;

  const handleCopy = async () => {
    if (!correctedText) return;
    try {
      await navigator.clipboard.writeText(correctedText);
      setCopied(true);
      onShowToast('Corrected text copied to clipboard!', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Copy failed', err);
      onShowToast('Could not copy to clipboard', 'error');
    }
  };

  const handleDownload = () => {
    if (!correctedText) return;
    const blob = new Blob([correctedText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'svvagy-corrected-text.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onShowToast('Text exported as .txt', 'info');
  };

  return (
    <section id="corrected-table-panel" className="flex-1 flex flex-col border border-[#1a1a1a] rounded-xl bg-[#0a0a0a] overflow-hidden shadow-2xl shadow-blue-900/5">
      <div className="px-4 py-2.5 bg-[#111] border-b border-[#1a1a1a] flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-500">
            Corrected Result
          </span>
          {correctedText && (
            <span className="text-[10px] font-mono text-gray-600">
              {wordCount} Words • {charCount} Chars
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {correctedText && (
            <button
              id="btn-download-corrected"
              onClick={handleDownload}
              title="Download as .txt"
              className="flex items-center gap-1 px-2.5 py-1 bg-[#161616] hover:bg-[#222] border border-[#262626] rounded-md text-[11px] font-medium text-gray-300 transition-colors cursor-pointer"
            >
              <Download className="h-3 w-3" />
              <span>Export</span>
            </button>
          )}
          <button
            id="btn-copy-full-text"
            disabled={!correctedText}
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-3 py-1 text-white text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
              copied
                ? 'bg-emerald-600'
                : 'bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-white" />
                <span>COPIED</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>COPY ALL</span>
              </>
            )}
          </button>
        </div>
      </div>
      <div className="relative flex-1 p-5 overflow-y-auto min-h-55 bg-[#0a0a0a]">
        {correctedText ? (
          <div id="corrected-text-container" className="whitespace-pre-wrap font-light text-base leading-relaxed text-white italic selection:bg-blue-600/30 selection:text-white">
            {correctedText}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full min-h-50 text-center text-gray-600">
            <Sparkles className="h-6 w-6 text-gray-700 mb-2" />
            <p className="text-xs font-medium text-gray-400">
              No analysis performed yet
            </p>
            <p className="text-[11px] text-gray-600 max-w-xs mt-1">
              Input text and click "Check Grammar" or choose a tone option to view the perfected result.
            </p>
          </div>
        )}
      </div>
      {correctedText && (
        <div className="border-t border-[#1a1a1a] bg-[#080808] px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          {summary && (
            <div className="flex items-center gap-3 text-[11px] font-mono text-gray-400">
              <span>Readability: <strong className="text-white">{summary.readabilityScore}/100</strong></span>
              <span>Grade: <strong className="text-white">{summary.gradeLevel}</strong></span>
              {summary.detectedTone && (
                <span className="hidden sm:inline">Tone: <strong className="text-white">{summary.detectedTone}</strong></span>
              )}
            </div>
          )}
          <button
            id="btn-replace-input"
            onClick={onReplaceInput}
            title="Replace input text with this corrected version"
            className="flex items-center gap-1 px-2.5 py-1 bg-[#161616] hover:bg-[#222] border border-[#262626] rounded-md text-[11px] font-medium text-gray-300 transition-colors ml-auto cursor-pointer"
          >
            <RefreshCw className="h-3 w-3 text-blue-400" />
            <span>Use as Input</span>
            <ArrowRight className="h-3 w-3 opacity-60" />
          </button>
        </div>
      )}
    </section>
  );
};