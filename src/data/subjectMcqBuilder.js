// Türkçe, Matematik, Fen Bilimleri, Sosyal Bilgiler ve İngilizce için
// doğrulanmış öğrenme çıktısı havuzundan 4 şıklı çoktan seçmeli soru üretici.
import { SUBJECT_MCQ_EXTRAS } from './subjectMcqExtras.js';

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

export function buildSubjectMcqQuestions(subject, extras = null) {
  const outcomes = Object.values(subject.outcomeBank || {});
  const questions = [];

  for (const outcome of outcomes) {
    const extra = extras?.[outcome.code];
    const fillItems = [
      ...(outcome.fillBlank || []),
      ...(extra?.fillBlank || [])
    ];

    // 1) Boşluk doldurma öğelerinden doğrudan 4 şıklı çoktan seçmeli sorular
    fillItems.forEach((fb, idx) => {
      if (!fb.wordBank || fb.wordBank.length < 4 || !fb.answer) return;
      const options = deterministicShuffle(fb.wordBank.slice(0, 4), `${subject.id}-${outcome.code}-fb-${idx}`);
      const answerIndex = options.indexOf(fb.answer);
      if (answerIndex < 0) return;

      questions.push({
        id: `${subject.id}-mcq-fb-${outcome.code}-${idx}`,
        conceptId: `${subject.id}-${outcome.code}`,
        difficulty: idx === 0 ? 'kolay' : 'orta',
        question: `[${outcome.topic}] ${fb.sentence}`,
        options,
        answerIndex,
        explanation: fb.explanation || `Doğru cevap "${fb.answer}" olmalıdır.`
      });
    });

    // 2) Eşleştirme çiftlerinden 4 şıklı kavram / anlam soruları (hem düz hem ters yönlü)
    const pairs = outcome.matchingPairs || [];
    if (pairs.length >= 4) {
      const allRights = pairs.map((p) => p.right);
      const allLefts = pairs.map((p) => p.left);
      const uniqueRights = new Set(allRights.map((r) => r.toLocaleLowerCase('tr-TR').trim())).size === allRights.length;
      const uniqueLefts = new Set(allLefts.map((l) => l.toLocaleLowerCase('tr-TR').trim())).size === allLefts.length;

      pairs.forEach((pair, idx) => {
        // Düz yön: Kavram -> Açıklama (tüm şıklar benzersizse)
        if (uniqueRights) {
          const options = deterministicShuffle(allRights, `${subject.id}-${outcome.code}-mp-${idx}`);
          const answerIndex = options.indexOf(pair.right);
          if (answerIndex >= 0) {
            questions.push({
              id: `${subject.id}-mcq-mp-${outcome.code}-${idx}`,
              conceptId: `${subject.id}-${outcome.code}`,
              difficulty: idx % 2 === 0 ? 'kolay' : 'orta',
              question: `[${outcome.topic}] "${pair.left}" kavramı veya ifadesi aşağıdakilerden hangisiyle eşleşir?`,
              options,
              answerIndex,
              explanation: `"${pair.left}" ifadesinin doğru karşılığı: ${pair.right}.`
            });
          }
        }

        // Ters yön: Açıklama -> Kavram (tüm şıklar benzersizse)
        if (uniqueLefts) {
          const revOptions = deterministicShuffle(allLefts, `${subject.id}-${outcome.code}-mpr-${idx}`);
          const revAnswerIndex = revOptions.indexOf(pair.left);
          if (revAnswerIndex >= 0) {
            questions.push({
              id: `${subject.id}-mcq-mpr-${outcome.code}-${idx}`,
              conceptId: `${subject.id}-${outcome.code}`,
              difficulty: idx % 2 === 0 ? 'orta' : 'zor',
              question: `[${outcome.topic}] "${pair.right}" açıklaması aşağıdakilerden hangisine aittir?`,
              options: revOptions,
              answerIndex: revAnswerIndex,
              explanation: `"${pair.right}" açıklaması "${pair.left}" kavramına aittir.`
            });
          }
        }
      });
    }
  }

  // 3) Derslere özel ek çoktan seçmeli sorular
  const extraMcqs = SUBJECT_MCQ_EXTRAS[subject.id] || [];
  extraMcqs.forEach((item) => {
    questions.push({
      id: item.id,
      conceptId: `${subject.id}-extra`,
      difficulty: item.difficulty || 'orta',
      question: `[${item.topic}] ${item.question}`,
      options: item.options,
      answerIndex: item.answerIndex,
      explanation: item.explanation
    });
  });

  return questions;
}
