import { existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const questionsDir = resolve(rootDir, 'src', 'data', 'questions');

const EXPECTED_CONCEPTS = [
  'nubuvvet-risalet',
  'vahiy-teblig',
  'ilahi-kitaplar',
  'felak-suresi',
  'ramazan-oruc',
  'sahur-imsak-iftar',
  'mukabele-teravih-kadir',
  'fitre-iftar-duasi',
  'durustluk',
  'merhamet',
  'adap-nezaket',
  'vatan-sehit-gazi',
  'cahiliye-kabe',
  'ailesi-cocuklugu',
  'emin-hilfulfudul',
  'fil-suresi',
  'kultur-gelenek',
  'ezan-salavat-mahya',
  'mevlit-edebiyat',
  'ilahi-musiki'
];

const VALID_DIFFICULTIES = new Set(['kolay', 'orta', 'zor']);
const MIN_EXPECTED_COUNT = 65;

let hasError = false;
let totalQuestions = 0;
const globalIds = new Set();
const globalTexts = new Map();

const normalizeText = (str) =>
  String(str || '')
    .toLocaleLowerCase('tr-TR')
    .replace(/\s+/g, ' ')
    .trim();

console.log('DKAB 6. Sınıf Soru Bankası Doğrulaması');
console.log('=====================================');

for (const conceptId of EXPECTED_CONCEPTS) {
  const filePath = resolve(questionsDir, `${conceptId}.js`);
  const errors = [];

  if (!existsSync(filePath)) {
    console.error(`[EKSİK] ${conceptId}.js bulunamadı.`);
    hasError = true;
    continue;
  }

  let mod;
  try {
    mod = await import(pathToFileURL(filePath).href);
  } catch (err) {
    console.error(`[HATA] ${conceptId}.js yüklenemedi: ${err.message}`);
    hasError = true;
    continue;
  }

  const questions = mod.default;
  if (!Array.isArray(questions)) {
    console.error(`[HATA] ${conceptId}.js default export bir dizi (array) olmalı.`);
    hasError = true;
    continue;
  }

  if (questions.length < MIN_EXPECTED_COUNT) {
    errors.push(`Soru sayısı ${questions.length} (en az beklenen: ${MIN_EXPECTED_COUNT})`);
  }

  const localIds = new Set();
  const localTexts = new Set();
  const answerDist = [0, 0, 0, 0];
  const diffDist = { kolay: 0, orta: 0, zor: 0 };

  questions.forEach((q, idx) => {
    const label = `Soru #${idx + 1}`;
    if (!q || typeof q !== 'object') {
      errors.push(`${label}: geçersiz nesne`);
      return;
    }

    if (typeof q.id !== 'string' || !q.id.trim()) {
      errors.push(`${label}: boş veya geçersiz id`);
    } else {
      if (localIds.has(q.id)) errors.push(`${label}: yinelenen yerel id "${q.id}"`);
      if (globalIds.has(q.id)) errors.push(`${label}: yinelenen global id "${q.id}"`);
      localIds.add(q.id);
      globalIds.add(q.id);
    }

    if (q.conceptId !== conceptId) {
      errors.push(`${label}: conceptId "${q.conceptId}" != "${conceptId}"`);
    }

    if (!VALID_DIFFICULTIES.has(q.difficulty)) {
      errors.push(`${label}: geçersiz difficulty "${q.difficulty}"`);
    } else {
      diffDist[q.difficulty] += 1;
    }

    if (typeof q.question !== 'string' || q.question.trim().length < 10) {
      errors.push(`${label}: soru metni boş veya çok kısa`);
    } else {
      const norm = normalizeText(q.question);
      if (localTexts.has(norm)) {
        errors.push(`${label}: aynı dosya içinde mükerrer soru metni`);
      }
      if (globalTexts.has(norm)) {
        errors.push(`${label}: "${globalTexts.get(norm)}" ile mükerrer soru metni`);
      }
      localTexts.add(norm);
      globalTexts.set(norm, q.id || `${conceptId}#${idx + 1}`);
    }

    if (!Array.isArray(q.options) || q.options.length !== 4) {
      errors.push(`${label}: options tam 4 şık olmalı`);
    } else {
      const seenOpts = new Set();
      q.options.forEach((opt, optIdx) => {
        if (typeof opt !== 'string' || !opt.trim()) {
          errors.push(`${label}: şık ${optIdx} boş`);
        } else {
          const normOpt = normalizeText(opt);
          if (seenOpts.has(normOpt)) {
            errors.push(`${label}: mükerrer şık ("${opt}")`);
          }
          seenOpts.add(normOpt);
        }
      });
    }

    if (
      typeof q.answerIndex !== 'number' ||
      !Number.isInteger(q.answerIndex) ||
      q.answerIndex < 0 ||
      q.answerIndex > 3
    ) {
      errors.push(`${label}: geçersiz answerIndex (${q.answerIndex})`);
    } else {
      answerDist[q.answerIndex] += 1;
    }

    if (typeof q.explanation !== 'string' || q.explanation.trim().length < 10) {
      errors.push(`${label}: açıklama boş veya çok kısa`);
    }
  });

  // Check answerIndex balance proportionally for any question count >= MIN_EXPECTED_COUNT
  if (questions.length >= MIN_EXPECTED_COUNT) {
    const minRatio = Math.min(...answerDist) / questions.length;
    const maxRatio = Math.max(...answerDist) / questions.length;
    if (minRatio < 0.08 || maxRatio > 0.4) {
      errors.push(`answerIndex dağılımı dengesiz: [${answerDist.join(', ')}]`);
    }
  }

  totalQuestions += questions.length;

  if (errors.length > 0) {
    hasError = true;
    console.error(`[BAŞARISIZ] ${conceptId}.js (${questions.length} soru)`);
    errors.slice(0, 12).forEach((e) => console.error(`   - ${e}`));
    if (errors.length > 12) {
      console.error(`   ... ve ${errors.length - 12} hata daha.`);
    }
  } else {
    console.log(
      `[TAMAM] ${conceptId}.js · ${questions.length} soru · şık:[${answerDist.join('/')}] · zorluk:[K:${diffDist.kolay}/O:${diffDist.orta}/Z:${diffDist.zor}]`
    );
  }
}

console.log('-------------------------------------');
console.log(`Toplam kavram: ${EXPECTED_CONCEPTS.length}, Toplam soru: ${totalQuestions}`);

if (hasError) {
  console.error('Doğrulama HATALARLA tamamlandı.');
  process.exit(1);
} else {
  console.log('Tüm soru dosyaları başarıyla doğrulandı!');
}
