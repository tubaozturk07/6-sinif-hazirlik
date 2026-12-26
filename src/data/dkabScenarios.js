import { DKAB_OUTCOME_BANK } from './dkabOutcomeBank.js';
import { DKAB_MEB_EXTRAS } from './dkabMebExtras.js';

export const DKAB_EXAM_PERIODS = [
  {
    id: '1d1y',
    title: '1. Dönem 1. Yazılı',
    shortTitle: '1.D · 1.Y',
    yearLabel: '2026-2027 (En Güncel)',
    sourceNote: 'MEB ÖDSGM 2026-2027 1. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      {
        id: 'dkab-1d1y-s1',
        number: 1,
        title: 'Senaryo 1',
        mebTotalQuestions: 7,
        distribution: [
          { code: '6.1.2', count: 3 },
          { code: '6.1.3', count: 2 },
          { code: '6.1.4', count: 1 },
          { code: '6.2.1', count: 1 }
        ]
      },
      {
        id: 'dkab-1d1y-s2',
        number: 2,
        title: 'Senaryo 2',
        mebTotalQuestions: 6,
        distribution: [
          { code: '6.1.2', count: 3 },
          { code: '6.1.3', count: 2 },
          { code: '6.1.4', count: 1 }
        ]
      },
      {
        id: 'dkab-1d1y-s3',
        number: 3,
        title: 'Senaryo 3',
        mebTotalQuestions: 5,
        distribution: [
          { code: '6.1.2', count: 2 },
          { code: '6.1.3', count: 2 },
          { code: '6.1.4', count: 1 }
        ]
      },
      {
        id: 'dkab-1d1y-s4',
        number: 4,
        title: 'Senaryo 4',
        mebTotalQuestions: 6,
        distribution: [
          { code: '6.1.2', count: 3 },
          { code: '6.1.3', count: 2 },
          { code: '6.2.1', count: 1 }
        ]
      },
      {
        id: 'dkab-1d1y-s5',
        number: 5,
        title: 'Senaryo 5',
        mebTotalQuestions: 6,
        distribution: [
          { code: '6.1.2', count: 3 },
          { code: '6.1.3', count: 3 }
        ]
      }
    ]
  },
  {
    id: '1d2y',
    title: '1. Dönem 2. Yazılı',
    shortTitle: '1.D · 2.Y',
    yearLabel: '2026-2027 (En Güncel)',
    sourceNote: 'MEB ÖDSGM 2026-2027 1. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      {
        id: 'dkab-1d2y-s1',
        number: 1,
        title: 'Senaryo 1',
        mebTotalQuestions: 8,
        distribution: [
          { code: '6.1.2', count: 1 },
          { code: '6.1.4', count: 1 },
          { code: '6.2.1', count: 1 },
          { code: '6.2.3', count: 3 },
          { code: '6.2.4', count: 1 },
          { code: '6.3.1', count: 1 }
        ]
      },
      {
        id: 'dkab-1d2y-s2',
        number: 2,
        title: 'Senaryo 2',
        mebTotalQuestions: 7,
        distribution: [
          { code: '6.2.1', count: 1 },
          { code: '6.2.3', count: 3 },
          { code: '6.2.4', count: 2 },
          { code: '6.3.1', count: 1 }
        ]
      },
      {
        id: 'dkab-1d2y-s3',
        number: 3,
        title: 'Senaryo 3',
        mebTotalQuestions: 7,
        distribution: [
          { code: '6.1.2', count: 1 },
          { code: '6.1.3', count: 1 },
          { code: '6.2.1', count: 1 },
          { code: '6.2.3', count: 2 },
          { code: '6.2.4', count: 2 }
        ]
      },
      {
        id: 'dkab-1d2y-s4',
        number: 4,
        title: 'Senaryo 4',
        mebTotalQuestions: 6,
        distribution: [
          { code: '6.1.2', count: 1 },
          { code: '6.1.4', count: 1 },
          { code: '6.2.1', count: 1 },
          { code: '6.2.3', count: 2 },
          { code: '6.2.4', count: 1 }
        ]
      }
    ]
  },
  {
    id: '2d1y',
    title: '2. Dönem 1. Yazılı',
    shortTitle: '2.D · 1.Y',
    yearLabel: '2025-2026 (Yayımlanan En Güncel)',
    sourceNote: 'MEB ÖDSGM 2025-2026 2. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      {
        id: 'dkab-2d1y-s1',
        number: 1,
        title: 'Senaryo 1',
        mebTotalQuestions: 11,
        distribution: [
          { code: '6.3.1', count: 1 },
          { code: '6.3.2', count: 2 },
          { code: '6.3.3', count: 3 },
          { code: '6.3.4', count: 2 },
          { code: '6.3.5', count: 1 },
          { code: '6.4.1', count: 2 }
        ]
      },
      {
        id: 'dkab-2d1y-s2',
        number: 2,
        title: 'Senaryo 2',
        mebTotalQuestions: 8,
        distribution: [
          { code: '6.3.2', count: 2 },
          { code: '6.3.3', count: 2 },
          { code: '6.3.4', count: 2 },
          { code: '6.4.1', count: 2 }
        ]
      },
      {
        id: 'dkab-2d1y-s3',
        number: 3,
        title: 'Senaryo 3',
        mebTotalQuestions: 10,
        distribution: [
          { code: '6.3.2', count: 3 },
          { code: '6.3.3', count: 2 },
          { code: '6.3.4', count: 1 },
          { code: '6.3.5', count: 2 },
          { code: '6.4.1', count: 2 }
        ]
      },
      {
        id: 'dkab-2d1y-s4',
        number: 4,
        title: 'Senaryo 4',
        mebTotalQuestions: 9,
        distribution: [
          { code: '6.3.1', count: 1 },
          { code: '6.3.2', count: 2 },
          { code: '6.3.3', count: 2 },
          { code: '6.3.4', count: 3 },
          { code: '6.3.5', count: 1 }
        ]
      },
      {
        id: 'dkab-2d1y-s5',
        number: 5,
        title: 'Senaryo 5',
        mebTotalQuestions: 8,
        distribution: [
          { code: '6.3.2', count: 1 },
          { code: '6.3.3', count: 3 },
          { code: '6.3.4', count: 2 },
          { code: '6.3.5', count: 1 },
          { code: '6.4.1', count: 1 }
        ]
      }
    ]
  },
  {
    id: '2d2y',
    title: '2. Dönem 2. Yazılı',
    shortTitle: '2.D · 2.Y',
    yearLabel: '2025-2026 (Yayımlanan En Güncel)',
    sourceNote: 'MEB ÖDSGM 2025-2026 2. Dönem Konu Soru Dağılım Tablosu',
    scenarios: [
      {
        id: 'dkab-2d2y-s1',
        number: 1,
        title: 'Senaryo 1',
        mebTotalQuestions: 11,
        distribution: [
          { code: '6.3.3', count: 1 },
          { code: '6.4.1', count: 1 },
          { code: '6.4.2', count: 2 },
          { code: '6.4.3', count: 3 },
          { code: '6.4.4', count: 1 },
          { code: '6.5.1', count: 3 }
        ]
      },
      {
        id: 'dkab-2d2y-s2',
        number: 2,
        title: 'Senaryo 2',
        mebTotalQuestions: 8,
        distribution: [
          { code: '6.3.4', count: 1 },
          { code: '6.3.5', count: 1 },
          { code: '6.4.2', count: 2 },
          { code: '6.4.3', count: 2 },
          { code: '6.5.1', count: 2 }
        ]
      },
      {
        id: 'dkab-2d2y-s3',
        number: 3,
        title: 'Senaryo 3',
        mebTotalQuestions: 10,
        distribution: [
          { code: '6.3.2', count: 1 },
          { code: '6.4.1', count: 1 },
          { code: '6.4.2', count: 3 },
          { code: '6.4.3', count: 2 },
          { code: '6.4.4', count: 1 },
          { code: '6.5.1', count: 2 }
        ]
      },
      {
        id: 'dkab-2d2y-s4',
        number: 4,
        title: 'Senaryo 4',
        mebTotalQuestions: 9,
        distribution: [
          { code: '6.3.3', count: 1 },
          { code: '6.3.4', count: 1 },
          { code: '6.4.2', count: 1 },
          { code: '6.4.3', count: 1 },
          { code: '6.4.4', count: 2 },
          { code: '6.5.1', count: 3 }
        ]
      },
      {
        id: 'dkab-2d2y-s5',
        number: 5,
        title: 'Senaryo 5',
        mebTotalQuestions: 11,
        distribution: [
          { code: '6.3.4', count: 1 },
          { code: '6.4.1', count: 1 },
          { code: '6.4.2', count: 3 },
          { code: '6.4.3', count: 3 },
          { code: '6.4.4', count: 1 },
          { code: '6.5.1', count: 2 }
        ]
      }
    ]
  }
];

export function getOutcomeInfo(code) {
  return DKAB_OUTCOME_BANK[code] || null;
}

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

/**
 * Verilen senaryo için bol pratik içeren
 * Açık Uçlu + Boşluk Doldurma + Eşleştirme soru listesi oluşturur.
 */
export function buildScenarioPractice(scenario, filterType = 'all') {
  const openEnded = [];
  const fillBlank = [];
  const matchingPairs = [];

  for (const dist of scenario.distribution) {
    const outcome = DKAB_OUTCOME_BANK[dist.code];
    if (!outcome) continue;

    const extra = DKAB_MEB_EXTRAS[dist.code];
    const allOpenEnded = [...outcome.openEnded, ...(extra?.openEnded || [])];
    const allFillBlank = [...outcome.fillBlank, ...(extra?.fillBlank || [])];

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

    // Her kazanımdan en az 2, az kazanımlı senaryolarda daha fazla eşleştirme çifti al
    const pairLimit = scenario.distribution.length <= 2 ? 4 : scenario.distribution.length <= 4 ? 3 : 2;
    outcome.matchingPairs.slice(0, pairLimit).forEach((pair, idx) => {
      matchingPairs.push({
        id: `${scenario.id}-mp-${dist.code}-${idx}`,
        outcomeCode: outcome.code,
        topic: outcome.topic,
        left: pair.left,
        right: pair.right
      });
    });
  }

  // Eşleştirmeyi 4'er-6'şar kolay yönetilir setlere böl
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
}
