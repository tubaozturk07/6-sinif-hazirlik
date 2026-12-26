// Senaryo soru ilerlemesini (çözüldü / yanlış-tekrar / yeni) tarayıcıda saklar.
// Yapı: { [questionId]: { status: 'correct' | 'wrong', updatedAt: ISOString } }

const STORAGE_KEY = 'sinif6_scenario_progress_v1';

export function loadScenarioProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveScenarioQuestionStatus(questionId, status) {
  if (!questionId) return;
  try {
    const current = loadScenarioProgress();
    current[questionId] = {
      status, // 'correct' | 'wrong'
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    // ignore storage errors
  }
}

export function getScenarioStats(items, progressMap) {
  let correct = 0;
  let wrong = 0;
  let unseen = 0;

  for (const item of items) {
    const entry = progressMap?.[item.id];
    if (entry?.status === 'correct') correct += 1;
    else if (entry?.status === 'wrong') wrong += 1;
    else unseen += 1;
  }

  return {
    total: items.length,
    correct,
    wrong,
    unseen
  };
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * 10'ar soru şeklinde karışık (rastgele) set seçer.
 * Öncelik sırası: 1) Çözülmemiş yeni sorular, 2) Yanlış/tekrar edilecek sorular, 3) Doğru çözülmüş sorular.
 */
export function pickSmartRandomSet(items, progressMap, count = 10) {
  const unseen = [];
  const wrong = [];
  const correct = [];

  for (const item of items) {
    const entry = progressMap?.[item.id];
    if (entry?.status === 'correct') correct.push(item);
    else if (entry?.status === 'wrong') wrong.push(item);
    else unseen.push(item);
  }

  const ordered = [
    ...shuffle(unseen),
    ...shuffle(wrong),
    ...shuffle(correct)
  ];

  return ordered.slice(0, Math.min(count, ordered.length));
}
