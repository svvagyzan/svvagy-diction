import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ToneRewriterBar } from './components/ToneRewriterBar';
import { InputTablePanel } from './components/InputTablePanel';
import { CorrectedTablePanel } from './components/CorrectedTablePanel';
import { SuggestionsTable } from './components/SuggestionsTable';
import { AccentGuideModal } from './components/AccentGuideModal';
import { ToastContainer, ToastMessage } from './components/Toast';
import { LANGUAGE_ACCENTS } from './data/accents';
import { 
  GrammarIssue, 
  AnalysisResult, 
  AnalysisSummary, 
  LanguageAccent, 
  ToneType 
} from './types';

export default function App() {
  const [text, setText] = useState<string>('');
  const [selectedAccent, setSelectedAccent] = useState<LanguageAccent>(LANGUAGE_ACCENTS[0]);
  const [correctedText, setCorrectedText] = useState<string>('');
  const [issues, setIssues] = useState<GrammarIssue[]>([]);
  const [summary, setSummary] = useState<AnalysisSummary | null>(null);
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isRewriting, setIsRewriting] = useState<boolean>(false);
  const [activeTone, setActiveTone] = useState<ToneType | null>(null);
  const [showAccentModal, setShowAccentModal] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [mobileActiveTab, setMobileActiveTab] = useState<'input' | 'corrected' | 'suggestions'>('input');

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t: ToastMessage) => t.id !== id));
    }, 3500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t: ToastMessage) => t.id !== id));
  };

  const handleAnalyzeGrammar = async () => {
    if (!text.trim()) {
      showToast('Enter the text first for analysis', 'error');
      return;
    }
    setIsAnalyzing(true);
    setActiveTone(null);
    try {
      const response = await fetch('/api/check-grammar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          accent: selectedAccent.id,
        }),
      });
      
      const data: AnalysisResult = await response.json();

      if (!response.ok) {
        throw new Error((data as any).error || `Server returned ${response.status}`);
      }

      setCorrectedText(data.correctedText || text);
      setIssues(data.issues || []);
      setSummary(data.summary || null);
      if ((data.issues || []).length > 0) {
        showToast(`Analysis complete: ${data.issues.length} suggestion found`, 'info');
      } else {
        showToast('All grammar and spelling checks passed!', 'success');
      }
    } catch (err: any) {
      console.error('Analysis failed:', err);
      showToast(err.message || 'Failed to check grammar. Check your GAK.', 'error');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRewriteTone = async (tone: ToneType) => {
    if (!text.trim()) {
      showToast('Enter text first to change the language style', 'error');
      return;
    }
    setIsRewriting(true);
    setActiveTone(tone);
    try {
      const response = await fetch('/api/rewrite-tone', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          tone,
          accent: selectedAccent.id,
        }),
      });
      
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `Server error ${response.status}`);
      }

      setCorrectedText(data.rewrittenText || text);
      showToast(`Text successfully converted to style ${tone.toUpperCase()}!`, 'success');
      setMobileActiveTab('corrected');
    } catch (err: any) {
      console.error('Tone rewrite failed:', err);
      showToast(err.message || 'Failed to change the writing style.', 'error');
    } finally {
      setIsRewriting(false);
    }
  };

  const handleAcceptIssue = (issue: GrammarIssue) => {
    if (!issue.original || !issue.suggestion) return;
    const regex = new RegExp(issue.original.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    const newText = text.replace(regex, issue.suggestion);
    setText(newText);
    setIssues((prev) =>
      prev.map((i: GrammarIssue) => (i.id === issue.id ? { ...i, accepted: true, dismissed: true } : i))
    );
    showToast(`Implemented: "${issue.original}" -> "${issue.suggestion}"`, 'success');
  };

  const handleDismissIssue = (issue: GrammarIssue) => {
    setIssues((prev) =>
      prev.map((i: GrammarIssue) => (i.id === issue.id ? { ...i, dismissed: true } : i))
    );
    showToast(`Ignore the advice to "${issue.original}"`, 'info');
  };

  const handleAcceptAll = () => {
    if (correctedText) {
      setText(correctedText);
      setIssues((prev) => prev.map((i: GrammarIssue) => ({ ...i, accepted: true, dismissed: true })));
      showToast('All the suggestions were successfully implemented!', 'success');
    }
  };

  const handleReplaceInputWithCorrected = () => {
    if (correctedText) {
      setText(correctedText);
      setIssues([]);
      showToast('The input text has been updated with the revised version.', 'info');
      setMobileActiveTab('input');
    }
  };

  const handleLoadPreset = (presetText: string, accentId?: string) => {
    setText(presetText);
    setCorrectedText('');
    setIssues([]);
    setSummary(null);
    if (accentId) {
      const found = LANGUAGE_ACCENTS.find((a: LanguageAccent) => a.id === accentId);
      if (found) setSelectedAccent(found);
    }
    showToast('The sample text was successfully loaded.', 'info');
  };

  const activeIssuesCount = issues.filter((i: GrammarIssue) => !i.dismissed).length;

  return (
    <div className="flex flex-col min-h-screen w-full bg-[#050505] text-[#e0e0e0] font-sans antialiased selection:bg-blue-600/30 selection:text-white">
      <Navbar
        selectedAccent={selectedAccent}
        onSelectAccent={(acc: LanguageAccent) => {
          setSelectedAccent(acc);
          showToast(`Dialek diatur ke ${acc.name}`, 'info');
        }}
        isAnalyzing={isAnalyzing}
        onOpenAccentGuide={() => setShowAccentModal(true)}
      />
      
      <div className="flex-1 flex flex-col max-w-[1600px] w-full mx-auto px-4 sm:px-6 py-4 gap-4">
        <ToneRewriterBar
          onRewriteTone={handleRewriteTone}
          isRewriting={isRewriting}
          activeTone={activeTone}
          hasText={text.trim().length > 0}
        />

        <div className="lg:hidden flex rounded-lg border border-[#222] bg-[#0c0c0c] p-1 text-xs font-semibold">
          <button
            id="mobile-tab-input"
            onClick={() => setMobileActiveTab('input')}
            className={`flex-1 rounded py-1.5 transition-all text-center cursor-pointer ${
              mobileActiveTab === 'input' ? 'bg-[#222] text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            1. Input {activeIssuesCount > 0 && `(${activeIssuesCount})`}
          </button>
          <button
            id="mobile-tab-corrected"
            onClick={() => setMobileActiveTab('corrected')}
            className={`flex-1 rounded py-1.5 transition-all text-center cursor-pointer ${
              mobileActiveTab === 'corrected' ? 'bg-blue-950 text-blue-300' : 'text-gray-400 hover:text-white'
            }`}
          >
            2. Result
          </button>
          <button
            id="mobile-tab-suggestions"
            onClick={() => setMobileActiveTab('suggestions')}
            className={`flex-1 rounded py-1.5 transition-all text-center cursor-pointer ${
              mobileActiveTab === 'suggestions' ? 'bg-[#222] text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            3. Suggestions ({activeIssuesCount})
          </button>
        </div>

        <main className="flex-1 grid grid-cols-12 gap-4">
          <div className={`col-span-12 lg:col-span-8 flex flex-col gap-4 ${mobileActiveTab === 'suggestions' ? 'hidden lg:flex' : 'flex'}`}>
            <div className={`${mobileActiveTab === 'corrected' ? 'hidden lg:flex' : 'flex'} flex-1 flex-col`}>
              <InputTablePanel
                text={text}
                onChangeText={(newVal: string) => setText(newVal)}
                issues={issues}
                isAnalyzing={isAnalyzing}
                onAnalyze={handleAnalyzeGrammar}
                onSelectIssue={(iss: GrammarIssue) => setSelectedIssueId(iss.id)}
                selectedIssueId={selectedIssueId}
                onLoadPreset={handleLoadPreset}
              />
            </div>
            <div className={`${mobileActiveTab === 'input' ? 'hidden lg:flex' : 'flex'} flex-1 flex-col`}>
              <CorrectedTablePanel
                correctedText={correctedText}
                originalText={text}
                summary={summary}
                onReplaceInput={handleReplaceInputWithCorrected}
                onShowToast={showToast}
              />
            </div>
          </div>

          <div className={`col-span-12 lg:col-span-4 ${mobileActiveTab === 'suggestions' ? 'block' : 'hidden lg:block'}`}>
            <SuggestionsTable
              issues={issues}
              onAcceptIssue={handleAcceptIssue}
              onDismissIssue={handleDismissIssue}
              onAcceptAll={handleAcceptAll}
              selectedIssueId={selectedIssueId}
              onSelectIssue={(iss: GrammarIssue) => setSelectedIssueId(iss.id)}
            />
          </div>
        </main>
      </div>

      <footer className="px-6 sm:px-8 py-3 bg-[#080808] border-t border-[#1a1a1a] flex justify-center items-center text-xs">
        <p className="text-[10px] text-gray-500 font-mono uppercase tracking-[2px]">
          Svvagy Diction Engine v1.0
        </p>
      </footer>

      <AccentGuideModal
        isOpen={showAccentModal}
        onClose={() => setShowAccentModal(false)}
        selectedAccent={selectedAccent}
        onSelectAccent={(acc: LanguageAccent) => {
          setSelectedAccent(acc);
          setShowAccentModal(false);
          showToast(`Dialect set to ${acc.name}`, 'info');
        }}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}