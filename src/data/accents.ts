import { LanguageAccent, ToneOption, SampleTextPreset } from '../types';

export const LANGUAGE_ACCENTS: LanguageAccent[] = [
  {
    id: 'en-US',
    name: 'US English',
    region: 'United States',
    flag: '🇺🇸',
    dialectNotes: 'Uses American spelling (-or, -ize, -er) and standard punctuation (double quotation marks with punctuation inside).',
    spellingRules: ['color, favor, labor', 'organize, analyze, summarize', 'center, theater, meter', 'gray, traveler, defense']
  },
  {
    id: 'en-GB',
    name: 'UK English',
    region: 'United Kingdom',
    flag: '🇬🇧',
    dialectNotes: 'Uses British/Oxford spelling (-our, -ise, -re) and single quotation conventions with punctuation outside when applicable.',
    spellingRules: ['colour, favour, labour', 'organise, analyse, summarise', 'centre, theatre, metre', 'grey, traveller, defence']
  },
  {
    id: 'en-AU',
    name: 'Australian English',
    region: 'Australia',
    flag: '🇦🇺',
    dialectNotes: 'Follows Commonwealth British spelling with Australian style guide norms, standard Australian vocabulary and phrasing.',
    spellingRules: ['colour, honour, behaviour', 'organise, specialise', 'programme / program context', 'inquiry / enquiry conventions']
  },
  {
    id: 'en-SG',
    name: 'Singapore English',
    region: 'Singapore',
    flag: '🇸🇬',
    dialectNotes: 'Standard Singapore English follows UK/Commonwealth spelling rules and formal international business conventions while recognizing local context.',
    spellingRules: ['standard British spelling (colour, organise, centre)', 'clear formal international register', 'clarification of colloquialisms']
  },
  {
    id: 'en-NZ',
    name: 'New Zealand English',
    region: 'New Zealand',
    flag: '🇳🇿',
    dialectNotes: 'Follows UK and Australasian spelling standards with distinctive New Zealand vocabulary and formal clarity.',
    spellingRules: ['colour, neighbour, honour', 'realise, recognise', 'programme, jewellery', 'centre, litre']
  },
  {
    id: 'en-CA',
    name: 'Canadian English',
    region: 'Canada',
    flag: '🇨🇦',
    dialectNotes: 'Blend of British and American conventions: British -our (colour), -re (centre) alongside American -ize (organize) and -yze (analyze).',
    spellingRules: ['colour, harbour, flavour', 'organize, realize', 'centre, theatre', 'traveler/traveller hybrid']
  },
  {
    id: 'en-IN',
    name: 'Indian English',
    region: 'India',
    flag: '🇮🇳',
    dialectNotes: 'Commonwealth British standard spelling with formal Indian English administrative idioms and grammatical precision.',
    spellingRules: ['colour, labour, splendour', 'formal polite epistolary style', 'prepositional clarity (revert back -> reply/revert)']
  },
  {
    id: 'id-ID',
    name: 'Indonesian (PUEBI / EYD)',
    region: 'Indonesia',
    flag: '🇮🇩',
    dialectNotes: 'Tata bahasa baku Bahasa Indonesia sesuai Pedoman Umum Ejaan Bahasa Indonesia (PUEBI / EYD V), tanda baca, dan kata baku.',
    spellingRules: ['standardisasi kata baku (analisis, sistem, praktik, izin, sekadar)', 'penggunaan imbuhan di- dan kata depan di', 'tanda baca koma dan titik koma']
  }
];

export const TONE_OPTIONS: ToneOption[] = [
  {
    id: 'formal',
    label: 'More Formal',
    description: 'Professional, elevated vocabulary, polished sentence flow for corporate or high-stakes contexts.',
    iconName: 'Briefcase',
    badge: 'Executive & Formal'
  },
  {
    id: 'casual',
    label: 'More Casual',
    description: 'Friendly, warm, conversational tone while preserving grammatical correctness and natural flow.',
    iconName: 'Coffee',
    badge: 'Relaxed & Natural'
  },
  {
    id: 'academic',
    label: 'More Academic',
    description: 'Rigorous vocabulary, objective stance, strong transitions, scholarly precision.',
    iconName: 'GraduationCap',
    badge: 'Scholarly & Precise'
  },
  {
    id: 'concise',
    label: 'More Concise',
    description: 'Eliminates filler words, tightens passive constructions, delivers message with maximum clarity.',
    iconName: 'Zap',
    badge: 'Direct & Tight'
  },
  {
    id: 'professional',
    label: 'Professional Work',
    description: 'Clear, polite, action-oriented business communication suitable for emails and reports.',
    iconName: 'Building',
    badge: 'Workplace Ready'
  },
  {
    id: 'creative',
    label: 'Creative & Vivid',
    description: 'Engaging adjectives, expressive rhythm, and dynamic phrasing to captivate readers.',
    iconName: 'Sparkles',
    badge: 'Expressive & Fresh'
  }
];

export const SAMPLE_PRESETS: SampleTextPreset[] = [
  {
    id: 'business-email',
    title: 'Business Proposal with Errors',
    category: 'Work Email',
    intendedAccent: 'en-US',
    text: `Dear Mr. Anderson, I am writing to you in regards to our meeting yesterday. We was discussing about the new marketing stratagy and how its going to affect our sales target. Me and my team has prepared the initial draft for your review. Please find attached the document. Their are many points that needs you're immediate attention, specially the budget allocation. If you could revert back to us by tomorrow morning, it would be greatly appreciated. Thanks for your cooperation and I hope to hear from you soon.`
  },
  {
    id: 'academic-draft',
    title: 'Academic Abstract with Run-ons & Typos',
    category: 'Academic',
    intendedAccent: 'en-GB',
    text: `This research paper investigate the effects of climate change on coastal eco-systems in south east asia. Many scientits belives that the rising sea tempratures has caused severe damage to the coral reefs, which is very dangerous for marine biodiversity. Furthermore the data collected from previous studys indicates that goverment policies is not effective enough to curb industrial emissions. In conclusion more empirical research should be conducted to understand the long term consequences.`
  },
  {
    id: 'uk-spelling-mismatch',
    title: 'UK Dialect & Punctuation Mix-up',
    category: 'UK Accent Test',
    intendedAccent: 'en-GB',
    text: `The organization decided to open a new center in the middle of the city. The labor department emphasized that every employee should prioritize quality over quantity. However the color scheme of the new office received a lot of criticism from the staff, whom thought it was too gray and uninspiring. Can you please check if the defense budget can be reorganized?`
  },
  {
    id: 'indonesian-puebi',
    title: 'Bahasa Indonesia Ejaan & Diksi',
    category: 'Bahasa Indonesia',
    intendedAccent: 'id-ID',
    text: `Selamat pagi Bapak/Ibu pimpinan, Sehubungan dengan surat yang kami terima kemaren, kami ingin konfirmasi bahwa team kami sudah menganalisa data penjualan di kwartal pertama. Hasil dari analisa tersebut menunjukan bahwa sistem pemasaran yang di jalankan saat ini masih belum efektip. Oleh karena itu, kami memohon ijin untuk merubah strategi promosi agar target omset perusahaan dapat tercapai secara maksimal. Atas perhatiannya kami ucapkan banyak-banyak terima kasih.`
  }
];