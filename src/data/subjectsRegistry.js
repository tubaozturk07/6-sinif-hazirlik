import { DKAB_OUTCOME_BANK } from './dkabOutcomeBank.js';
import { DKAB_MEB_EXTRAS } from './dkabMebExtras.js';
import { DKAB_EXAM_PERIODS } from './dkabScenarios.js';
import { TURKCE_OUTCOME_BANK, TURKCE_EXAM_PERIODS } from './turkceScenarios.js';
import { MAT_OUTCOME_BANK, MAT_EXAM_PERIODS } from './matScenarios.js';
import { FEN_OUTCOME_BANK, FEN_EXAM_PERIODS } from './fenScenarios.js';
import { SOSYAL_OUTCOME_BANK, SOSYAL_EXAM_PERIODS } from './sosyalScenarios.js';
import { ENG_OUTCOME_BANK, ENG_EXAM_PERIODS } from './ingilizceScenarios.js';
import {
  EXTRA_TURKCE,
  EXTRA_MAT,
  EXTRA_FEN,
  EXTRA_SOSYAL,
  EXTRA_ENG
} from './extraScenarioQuestions.js';
import { buildSubjectMcqQuestions } from './subjectMcqBuilder.js';

function deterministicShuffle(list, seedStr) {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i += 1) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createBuilder(bank, extras = null) {
  return (scenario, filterType = 'all') => {
    const openEnded = [];
    const fillBlank = [];
    const matchingPairs = [];

    for (const dist of scenario.distribution) {
      const outcome = bank[dist.code];
      if (!outcome) continue;

      const extra = extras?.[dist.code];
      const allOpenEnded = [...(outcome.openEnded || []), ...(extra?.openEnded || [])];
      const allFillBlank = [...(outcome.fillBlank || []), ...(extra?.fillBlank || [])];

      allOpenEnded.forEach((item, idx) => {
        openEnded.push({
          id: `${scenario.id}-oe-${dist.code}-${idx}`,
          type: 'open-ended',
          typeLabel: 'Açık Uçlu',
          outcomeCode: outcome.code,
          topic: outcome.topic,
          ...item
        });
      });

      allFillBlank.forEach((item, idx) => {
        fillBlank.push({
          id: `${scenario.id}-fb-${dist.code}-${idx}`,
          type: 'fill-blank',
          typeLabel: 'Boşluk Doldurma',
          outcomeCode: outcome.code,
          topic: outcome.topic,
          ...item,
          shuffledWords: deterministicShuffle(item.wordBank, `${scenario.id}-${dist.code}-${idx}`)
        });
      });

      const pairs = outcome.matchingPairs || [];
      pairs.forEach((pair, idx) => {
        matchingPairs.push({
          id: `${scenario.id}-mp-${dist.code}-${idx}`,
          outcomeCode: outcome.code,
          topic: outcome.topic,
          left: pair.left,
          right: pair.right
        });
      });
    }

    const matchingSets = [];
    const chunkSize = 4;
    for (let i = 0; i < matchingPairs.length; i += chunkSize) {
      const chunk = matchingPairs.slice(i, i + chunkSize);
      matchingSets.push({
        id: `${scenario.id}-match-set-${i / chunkSize}`,
        type: 'matching',
        typeLabel: 'Eşleştirme',
        setNumber: i / chunkSize + 1,
        pairs: chunk,
        options: deterministicShuffle(
          chunk.map((p) => p.right),
          `${scenario.id}-opts-${i}`
        )
      });
    }

    const counts = {
      openEnded: openEnded.length,
      fillBlank: fillBlank.length,
      matchingSets: matchingSets.length,
      matchingPairs: matchingPairs.length
    };

    let items = [];
    if (filterType === 'open-ended') {
      items = openEnded;
    } else if (filterType === 'fill-blank') {
      items = fillBlank;
    } else if (filterType === 'matching') {
      items = matchingSets;
    } else {
      items = [...openEnded, ...matchingSets, ...fillBlank];
    }

    return { items, counts };
  };
}

export const SCENARIO_SUBJECTS = [
  {
    id: 'dkab',
    name: 'Din Kültürü ve Ahlak Bilgisi',
    shortName: 'DKAB',
    periods: DKAB_EXAM_PERIODS,
    outcomeBank: DKAB_OUTCOME_BANK,
    extras: DKAB_MEB_EXTRAS,
    getOutcomeInfo: (code) => DKAB_OUTCOME_BANK[code] || null,
    buildPractice: createBuilder(DKAB_OUTCOME_BANK, DKAB_MEB_EXTRAS)
  },
  {
    id: 'turkce',
    name: 'Türkçe',
    shortName: 'Türkçe',
    periods: TURKCE_EXAM_PERIODS,
    outcomeBank: TURKCE_OUTCOME_BANK,
    extras: EXTRA_TURKCE,
    getOutcomeInfo: (code) => TURKCE_OUTCOME_BANK[code] || null,
    buildPractice: createBuilder(TURKCE_OUTCOME_BANK, EXTRA_TURKCE)
  },
  {
    id: 'matematik',
    name: 'Matematik',
    shortName: 'Matematik',
    periods: MAT_EXAM_PERIODS,
    outcomeBank: MAT_OUTCOME_BANK,
    extras: EXTRA_MAT,
    getOutcomeInfo: (code) => MAT_OUTCOME_BANK[code] || null,
    buildPractice: createBuilder(MAT_OUTCOME_BANK, EXTRA_MAT)
  },
  {
    id: 'fen',
    name: 'Fen Bilimleri',
    shortName: 'Fen Bilimleri',
    periods: FEN_EXAM_PERIODS,
    outcomeBank: FEN_OUTCOME_BANK,
    extras: EXTRA_FEN,
    getOutcomeInfo: (code) => FEN_OUTCOME_BANK[code] || null,
    buildPractice: createBuilder(FEN_OUTCOME_BANK, EXTRA_FEN)
  },
  {
    id: 'sosyal',
    name: 'Sosyal Bilgiler',
    shortName: 'Sosyal Bilgiler',
    periods: SOSYAL_EXAM_PERIODS,
    outcomeBank: SOSYAL_OUTCOME_BANK,
    extras: EXTRA_SOSYAL,
    getOutcomeInfo: (code) => SOSYAL_OUTCOME_BANK[code] || null,
    buildPractice: createBuilder(SOSYAL_OUTCOME_BANK, EXTRA_SOSYAL)
  },
  {
    id: 'ingilizce',
    name: 'İngilizce',
    shortName: 'İngilizce',
    periods: ENG_EXAM_PERIODS,
    outcomeBank: ENG_OUTCOME_BANK,
    extras: EXTRA_ENG,
    getOutcomeInfo: (code) => ENG_OUTCOME_BANK[code] || null,
    buildPractice: createBuilder(ENG_OUTCOME_BANK, EXTRA_ENG)
  }
];

SCENARIO_SUBJECTS.forEach((subj) => {
  if (subj.id !== 'dkab') {
    subj.mcqQuestions = buildSubjectMcqQuestions(subj, subj.extras);
  }
});
