export type IssueType = 'spelling' | 'grammar' | 'punctuation' | 'style' | 'accent' | 'word_choice';

export interface GrammarIssue {
  id: string;
  original: string;
  suggestion: string;
  type: IssueType;
  explanation: string;
  sentenceContext?: string;
  offset?: number;
  length?: number;
  accepted?: boolean;
  dismissed?: boolean;
}

export interface AnalysisSummary {
  overallAssessment: string;
  readabilityScore: number;
  gradeLevel: string;
  detectedTone: string;
  clarityRating: 'High' | 'Moderate' | 'Needs Improvement';
  totalIssuesCount: number;
}

export interface AnalysisResult {
  originalText: string;
  correctedText: string;
  issues: GrammarIssue[];
  summary: AnalysisSummary;
  accent: string;
  timestamp: number;
}

export interface LanguageAccent {
  id: string;
  name: string;
  region: string;
  flag: string;
  dialectNotes: string;
  spellingRules: string[];
}

export type ToneType = 'formal' | 'casual' | 'academic' | 'concise' | 'professional' | 'creative';

export interface ToneOption {
  id: ToneType;
  label: string;
  description: string;
  iconName: string;
  badge: string;
}

export interface SampleTextPreset {
  id: string;
  title: string;
  category: string;
  text: string;
  intendedAccent: string;
}