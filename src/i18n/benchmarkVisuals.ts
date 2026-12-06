import type { Locale } from './locales';

/** Snapshot from Kiosos spatial benchmark — 100 paired questions (Nov 2026). */
export const benchmarkSnapshot = {
  questionCount: 100,
  models: [
    { id: 'gemini', shortLabel: { en: 'Gemini 4', tr: 'Gemini 4' }, accuracy: 79, correct: 79 },
    { id: 'kimi', shortLabel: { en: 'Kimi K3', tr: 'Kimi K3' }, accuracy: 79, correct: 79 },
  ],
  scenarios: {
    fallen: { label: { en: 'Clear outcome', tr: 'Net sonuç' }, gemini: 96, kimi: 94 },
    supported: { label: { en: 'Harder call', tr: 'Zor karar' }, gemini: 62, kimi: 64 },
  },
  agreement: {
    bothRight: 75,
    bothWrong: 17,
    split: 8,
  },
} as const;

type VisualCopy = {
  resultsKicker: string;
  resultsTitle: string;
  resultsLead: string;
  metaLine: string;
  tieBadge: string;
  scoreCaption: string;
  scenarioKicker: string;
  scenarioTitle: string;
  scenarioLead: string;
  scenarioEasyHint: string;
  scenarioHardHint: string;
  agreementKicker: string;
  agreementTitle: string;
  agreementLead: string;
  bothRightLabel: string;
  bothWrongLabel: string;
  splitLabel: string;
  closingKicker: string;
  closingTitle: string;
  closingBody: string;
};

const copy: Record<Locale, VisualCopy> = {
  en: {
    resultsKicker: 'First results',
    resultsTitle: 'About eight in ten — then it gets harder.',
    resultsLead:
      'We asked two leading models the same spatial questions. On the full set, both scored the same. The gap shows up when the scene is harder to read.',
    metaLine: '100 spatial questions · human-checked answers',
    tieBadge: 'Even match on the full set',
    scoreCaption: 'right answers',
    scenarioKicker: 'What changed',
    scenarioTitle: 'Easy scenes vs tougher calls.',
    scenarioLead: 'When the outcome was obvious, scores climbed. When the object was still balanced, both models slipped — that is the room we build for.',
    scenarioEasyHint: 'Outcome was clear',
    scenarioHardHint: 'Still balanced — tougher read',
    agreementKicker: 'Together',
    agreementTitle: 'They agreed most of the time.',
    agreementLead: 'On three quarters of questions both models got it right. On seventeen, both missed — honest testing, not a sales chart.',
    bothRightLabel: 'Both right',
    bothWrongLabel: 'Both missed',
    splitLabel: 'One right, one wrong',
    closingKicker: 'For your shop',
    closingTitle: 'We publish before we promise.',
    closingBody:
      'ÇırakAI is built on tests like these — so workshop memory is backed by evidence you can see.',
  },
  tr: {
    resultsKicker: 'İlk sonuçlar',
    resultsTitle: 'On bire yakın — sonra zorlaşıyor.',
    resultsLead:
      'İki güçlü modele aynı mekânsal soruları sorduk. Tüm sette skorlar eşit. Fark, sahneyi okumanın zorlaştığı yerde çıkıyor.',
    metaLine: '100 mekânsal soru · insan kontrolü',
    tieBadge: 'Tüm sette berabere',
    scoreCaption: 'doğru cevap',
    scenarioKicker: 'Ne değişti',
    scenarioTitle: 'Kolay sahne, zor karar.',
    scenarioLead:
      'Sonuç net olduğunda skorlar yükseldi. Nesne hâlâ dengedeyken ikisi de düştü — bizim geliştirdiğimiz alan tam burası.',
    scenarioEasyHint: 'Sonuç netti',
    scenarioHardHint: 'Hâlâ dengede — zor okuma',
    agreementKicker: 'Birlikte',
    agreementTitle: 'Çoğu zaman aynı cevap.',
    agreementLead:
      'Soruların dörtte üçünü ikisi de doğru buldu. On yedisinde ikisi de kaçırdı — satış grafiği değil, dürüst test.',
    bothRightLabel: 'İkisi doğru',
    bothWrongLabel: 'İkisi kaçırdı',
    splitLabel: 'Biri doğru, biri yanlış',
    closingKicker: 'Atölyeniz için',
    closingTitle: 'Vaat etmeden önce yayınlarız.',
    closingBody:
      'ÇırakAI bu tür testlerin üzerine kuruluyor — atölye hafızası, görebildiğiniz kanıtla.',
  },
};

export function getBenchmarkVisualCopy(locale: Locale): VisualCopy {
  return copy[locale];
}

export function modelLabel(locale: Locale, id: 'gemini' | 'kimi'): string {
  const m = benchmarkSnapshot.models.find((x) => x.id === id);
  return m ? m.shortLabel[locale] : id;
}