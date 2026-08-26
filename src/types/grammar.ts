export type AccentType = 'en-US' | 'en-GB' | 'en-AU' | 'en-NZ' | 'en-SG' | 'en-CA' | 'en-IN' | 'id-ID';
export type ToneType = 'default' | 'formal' | 'casual' | 'academic';

export interface GrammarMatch {
  message: string;
  shortMessage: string;
  offset: number;
  length: number;
  replacements: { value: string }[];
  rule: {
    id: string;
    description: string;
    category: { name: string };
  };
}

export interface CheckApiResponse {
  matches: GrammarMatch[];
  correctedText: string;
  error?: string;
}