import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  FileText,
  HelpCircle,
  Link2,
  PenLine,
  RotateCcw,
  Trophy,
  XCircle
} from 'lucide-react';
import {
  loadScenarioProgress,
  pickSmartRandomSet,
  saveScenarioQuestionStatus
} from '../db/scenarioProgress.js';

export default function ScenarioPracticeView({
  subject,
  period,
  scenario,
  filterType = 'random-10',
  onBack
}) {
  const [runSeed, setRunSeed] = useState(0);

  const initialProgress = useMemo(() => loadScenarioProgress(), [runSeed, scenario.id, filterType]);

  const items = useMemo(() => {
    if (filterType === 'random-10') {
      const { items: allItems } = subject.buildPractice(scenario, 'all');
      return pickSmartRandomSet(allItems, initialProgress, 10);
    }
    if (filterType === 'wrong-only') {
      const { items: allItems } = subject.buildPractice(scenario, 'all');
      return allItems.filter((item) => initialProgress[item.id]?.status === 'wrong');
    }
    return subject.buildPractice(scenario, filterType).items;
  }, [subject, scenario, filterType, initialProgress, runSeed]);

  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  // Per-question state
  const [openText, setOpenText] = useState('');
  const [openRevealed, setOpenRevealed] = useState(false);
  const [openRating, setOpenRating] = useState(null); // 'full' | 'partial' | 'miss'

  const [selectedWord, setSelectedWord] = useState('');
  const [fillChecked, setFillChecked] = useState(false);

  // Matching: { [pairId]: selectedRightOption }
  const [matchSelections, setMatchSelections] = useState({});
  const [matchChecked, setMatchChecked] = useState(false);

  // Summary tracker
  const [results, setResults] = useState({
    openFull: 0,
    openPartial: 0,
    openMiss: 0,
    fillCorrect: 0,
    fillWrong: 0,
    matchCorrect: 0,
    matchTotal: 0
  });

  const current = items[index];
  const previousStatus = current ? initialProgress[current.id]?.status : null;
  const progressPct = items.length > 0 ? Math.round(((index + 1) / items.length) * 100) : 0;

  const resetQuestionState = () => {
    setOpenText('');
    setOpenRevealed(false);
    setOpenRating(null);
    setSelectedWord('');
    setFillChecked(false);
    setMatchSelections({});
    setMatchChecked(false);
  };

  const handleRestart = () => {
    setRunSeed((s) => s + 1);
    setIndex(0);
    setFinished(false);
    setResults({
      openFull: 0,
      openPartial: 0,
      openMiss: 0,
      fillCorrect: 0,
      fillWrong: 0,
      matchCorrect: 0,
      matchTotal: 0
    });
    resetQuestionState();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goNext = () => {
    if (index + 1 >= items.length) {
      setFinished(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setIndex((prev) => prev + 1);
    resetQuestionState();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenRate = (rating) => {
    if (openRating) return;
    setOpenRating(rating);
    saveScenarioQuestionStatus(current.id, rating === 'full' ? 'correct' : 'wrong');
    setResults((prev) => ({
      ...prev,
      openFull: prev.openFull + (rating === 'full' ? 1 : 0),
      openPartial: prev.openPartial + (rating === 'partial' ? 1 : 0),
      openMiss: prev.openMiss + (rating === 'miss' ? 1 : 0)
    }));
  };

  const handleFillCheck = () => {
    if (!selectedWord || fillChecked) return;
    const isCorrect =
      selectedWord.trim().toLocaleLowerCase('tr') ===
      current.answer.trim().toLocaleLowerCase('tr');
    setFillChecked(true);
    saveScenarioQuestionStatus(current.id, isCorrect ? 'correct' : 'wrong');
    setResults((prev) => ({
      ...prev,
      fillCorrect: prev.fillCorrect + (isCorrect ? 1 : 0),
      fillWrong: prev.fillWrong + (!isCorrect ? 1 : 0)
    }));
  };

  const handleMatchSelect = (pairId, rightText) => {
    if (matchChecked) return;
    setMatchSelections((prev) => ({ ...prev, [pairId]: rightText }));
  };

  const handleMatchCheck = () => {
    if (matchChecked) return;
    let correctCount = 0;
    current.pairs.forEach((p) => {
      if (matchSelections[p.id] === p.right) correctCount += 1;
    });
    const allCorrect = correctCount === current.pairs.length;
    setMatchChecked(true);
    saveScenarioQuestionStatus(current.id, allCorrect ? 'correct' : 'wrong');
    setResults((prev) => ({
      ...prev,
      matchCorrect: prev.matchCorrect + correctCount,
      matchTotal: prev.matchTotal + current.pairs.length
    }));
  };

  const allPairsSelected =
    current?.type === 'matching' &&
    current.pairs.every((p) => Boolean(matchSelections[p.id]));

  const canGoNext =
    (current?.type === 'open-ended' && Boolean(openRating)) ||
    (current?.type === 'fill-blank' && fillChecked) ||
    (current?.type === 'matching' && matchChecked);

  const modeLabel =
    filterType === 'random-10'
      ? '10 Karışık Soru'
      : filterType === 'wrong-only'
      ? 'Tekrar Edilecek Sorular'
      : current?.typeLabel || 'Pratik';

  if (!current && !finished) {
    return (
      <div className="scenario-summary-card">
        <h2>Şu an tekrar edilecek soru yok!</h2>
        <p className="summary-subtitle">
          Bu senaryoda daha önce çözemediğin veya yanlış yaptığın soru bulunmuyor.
        </p>
        <button type="button" className="btn btn-primary" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>Senaryolara Dön</span>
        </button>
      </div>
    );
  }

  if (finished) {
    const totalOpen = results.openFull + results.openPartial + results.openMiss;
    const totalFill = results.fillCorrect + results.fillWrong;

    return (
      <div className="scenario-summary-card">
        <div className="summary-icon" aria-hidden="true">
          <Trophy size={36} />
        </div>
        <h2>Harika! {subject.shortName} · {scenario.title} Seti Tamamlandı</h2>
        <p className="summary-subtitle">
          Çözdüğün ve tekrar etmen gereken sorular kaydedildi. Bir sonraki 10 soruluk sette önce
          çözmediğin ve zorlandığın sorular gelecek.
        </p>

        <div className="summary-metrics">
          {totalOpen > 0 && (
            <div className="summary-metric">
              <span className="summary-metric-label">Açık Uçlu (Öz Değerlendirme)</span>
              <strong>{results.openFull} Tam · {results.openPartial} Kısmen · {results.openMiss} Tekrar</strong>
            </div>
          )}
          {results.matchTotal > 0 && (
            <div className="summary-metric">
              <span className="summary-metric-label">Eşleştirme</span>
              <strong>{results.matchCorrect} / {results.matchTotal} Doğru</strong>
            </div>
          )}
          {totalFill > 0 && (
            <div className="summary-metric">
              <span className="summary-metric-label">Boşluk Doldurma</span>
              <strong>{results.fillCorrect} / {totalFill} Doğru</strong>
            </div>
          )}
        </div>

        <div className="summary-actions">
          <button type="button" className="btn btn-secondary" onClick={onBack}>
            <ArrowLeft size={16} />
            <span>Senaryolara Dön</span>
          </button>
          <button type="button" className="btn btn-primary" onClick={handleRestart}>
            <RotateCcw size={16} />
            <span>{filterType === 'random-10' ? 'Yeni 10 Karışık Soru Çöz' : 'Bu Seti Tekrar Çöz'}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="practice-shell">
      <div className="practice-topbar">
        <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>Senaryolar</span>
        </button>
        <div className="practice-meta">
          <strong>{subject.shortName} · {period.title} · {scenario.title}</strong>
          <span>
            {modeLabel} · Soru {index + 1} / {items.length}
          </span>
        </div>
      </div>

      <div className="practice-progress" role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100}>
        <div className="practice-progress-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <article className="practice-card">
        <div className="practice-card-tags">
          <span className={`type-pill type-pill-${current.type}`}>
            {current.type === 'open-ended' && <PenLine size={14} />}
            {current.type === 'matching' && <Link2 size={14} />}
            {current.type === 'fill-blank' && <FileText size={14} />}
            {current.typeLabel}
          </span>
          {current.styleTag && (
            <span className="outcome-pill">{current.styleTag}</span>
          )}
          {previousStatus === 'correct' && (
            <span className="prog-pill prog-pill-ok">
              <CheckCircle2 size={12} /> Daha önce çözüldü
            </span>
          )}
          {previousStatus === 'wrong' && (
            <span className="prog-pill prog-pill-wrong">
              <XCircle size={12} /> Tekrar sorusu
            </span>
          )}
          {current.outcomeCode && (
            <span className="outcome-pill">
              {current.outcomeCode} · {current.topic}
            </span>
          )}
          {current.type === 'matching' && (
            <span className="outcome-pill">Set {current.setNumber}</span>
          )}
        </div>

        {/* 1) AÇIK UÇLU SORU */}
        {current.type === 'open-ended' && (
          <div className="practice-body">
            <h2 className="practice-question">{current.prompt}</h2>
            <label className="practice-label" htmlFor="open-answer-input">
              Cevabını buraya yaz (veya önce aklından düşün):
            </label>
            <textarea
              id="open-answer-input"
              className="practice-textarea"
              rows={4}
              value={openText}
              onChange={(e) => setOpenText(e.target.value)}
              placeholder="Kendi cümlelerinle cevabını yazabilirsin..."
            />

            {!openRevealed && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setOpenRevealed(true)}
              >
                <Eye size={17} />
                <span>Cevabı Göster ve Karşılaştır</span>
              </button>
            )}

            {openRevealed && (
              <div className="answer-reveal-box">
                <div className="answer-reveal-header">
                  <CheckCircle2 size={18} />
                  <strong>Örnek Tam Cevap</strong>
                </div>
                <p className="answer-sample-text">{current.sampleAnswer}</p>

                <div className="answer-keypoints">
                  <h4>Tam Puan İçin Olması Gereken Noktalar:</h4>
                  <ul>
                    {current.keyPoints.map((kp, i) => (
                      <li key={i}>{kp}</li>
                    ))}
                  </ul>
                </div>

                <div className="self-rate-box">
                  <p className="self-rate-prompt">
                    <HelpCircle size={15} />
                    <span>Kendi cevabını nasıl değerlendiriyorsun? (Diğer soruya geçmek için seç)</span>
                  </p>
                  <div className="self-rate-buttons">
                    <button
                      type="button"
                      className={`rate-btn rate-btn-full ${openRating === 'full' ? 'rate-btn-selected' : ''}`}
                      onClick={() => handleOpenRate('full')}
                      disabled={Boolean(openRating)}
                    >
                      <CheckCircle2 size={16} />
                      Tam Doğru
                    </button>
                    <button
                      type="button"
                      className={`rate-btn rate-btn-partial ${openRating === 'partial' ? 'rate-btn-selected' : ''}`}
                      onClick={() => handleOpenRate('partial')}
                      disabled={Boolean(openRating)}
                    >
                      Kısmen Doğru
                    </button>
                    <button
                      type="button"
                      className={`rate-btn rate-btn-miss ${openRating === 'miss' ? 'rate-btn-selected' : ''}`}
                      onClick={() => handleOpenRate('miss')}
                      disabled={Boolean(openRating)}
                    >
                      <XCircle size={16} />
                      Tekrar Etmeliyim
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 2) BOŞLUK DOLDURMA SORUSU */}
        {current.type === 'fill-blank' && (
          <div className="practice-body">
            <h2 className="practice-question">
              Cümledeki boşluğa uygun kelimeyi seçip kontrol et:
            </h2>

            <p className="fill-sentence">
              {current.sentence.split('_____').map((part, i, arr) => (
                <React.Fragment key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <span
                      className={`blank-slot ${
                        fillChecked
                          ? selectedWord === current.answer
                            ? 'blank-correct'
                            : 'blank-wrong'
                          : selectedWord
                          ? 'blank-filled'
                          : ''
                      }`}
                    >
                      {selectedWord || '______'}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </p>

            <div className="word-bank" role="group" aria-label="Kelime seçenekleri">
              {current.shuffledWords.map((word) => {
                const isSelected = selectedWord === word;
                const isRightAnswer = fillChecked && word === current.answer;
                const isWrongSelected = fillChecked && isSelected && word !== current.answer;

                return (
                  <button
                    key={word}
                    type="button"
                    disabled={fillChecked}
                    className={`word-chip ${isSelected ? 'word-chip-selected' : ''} ${
                      isRightAnswer ? 'word-chip-correct' : ''
                    } ${isWrongSelected ? 'word-chip-wrong' : ''}`}
                    onClick={() => setSelectedWord(word)}
                  >
                    {word}
                  </button>
                );
              })}
            </div>

            {!fillChecked && (
              <button
                type="button"
                className="btn btn-primary"
                disabled={!selectedWord}
                onClick={handleFillCheck}
              >
                <CheckCircle2 size={17} />
                <span>Cevabı Kontrol Et</span>
              </button>
            )}

            {fillChecked && (
              <div
                className={`answer-reveal-box ${
                  selectedWord === current.answer ? 'reveal-success' : 'reveal-danger'
                }`}
              >
                <div className="answer-reveal-header">
                  {selectedWord === current.answer ? (
                    <>
                      <CheckCircle2 size={18} />
                      <strong>Harika, doğru!</strong>
                    </>
                  ) : (
                    <>
                      <XCircle size={18} />
                      <strong>Doğru cevap: {current.answer}</strong>
                    </>
                  )}
                </div>
                <p className="answer-sample-text">{current.explanation}</p>
              </div>
            )}
          </div>
        )}

        {/* 3) EŞLEŞTİRME SORUSU */}
        {current.type === 'matching' && (
          <div className="practice-body">
            <h2 className="practice-question">
              Sol taraftaki her kavramı sağdaki doğru açıklamayla eşleştir:
            </h2>

            <div className="matching-list">
              {current.pairs.map((pair) => {
                const chosen = matchSelections[pair.id] || '';
                const isRight = matchChecked && chosen === pair.right;
                const isWrong = matchChecked && chosen !== pair.right;

                return (
                  <div
                    key={pair.id}
                    className={`matching-row ${isRight ? 'matching-row-correct' : ''} ${
                      isWrong ? 'matching-row-wrong' : ''
                    }`}
                  >
                    <div className="matching-left">
                      <strong>{pair.left}</strong>
                      <small>{pair.outcomeCode}</small>
                    </div>
                    <div className="matching-right">
                      <select
                        className="matching-select"
                        value={chosen}
                        disabled={matchChecked}
                        onChange={(e) => handleMatchSelect(pair.id, e.target.value)}
                        aria-label={`${pair.left} için eşleştirme seç`}
                      >
                        <option value="">Bir açıklama seç...</option>
                        {current.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {isRight && (
                        <div className="match-feedback match-feedback-ok">
                          <CheckCircle2 size={15} /> Doğru eşleşme
                        </div>
                      )}
                      {isWrong && (
                        <div className="match-feedback match-feedback-err">
                          <XCircle size={15} /> Doğrusu: <strong>{pair.right}</strong>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {!matchChecked && (
              <button
                type="button"
                className="btn btn-primary"
                disabled={!allPairsSelected}
                onClick={handleMatchCheck}
              >
                <CheckCircle2 size={17} />
                <span>Eşleştirmeyi Kontrol Et</span>
              </button>
            )}

            {matchChecked && (
              <div className="answer-reveal-box">
                <div className="answer-reveal-header">
                  <CheckCircle2 size={18} />
                  <strong>
                    Eşleştirme kontrol edildi!{' '}
                    {
                      current.pairs.filter((p) => matchSelections[p.id] === p.right).length
                    }{' '}
                    / {current.pairs.length} doğru
                  </strong>
                </div>
                <p className="answer-sample-text">
                  Yanlış eşleşmelerin doğru karşılıkları yukarıda gösterildi. İnceledikten sonra
                  diğer soruya geçebilirsin.
                </p>
              </div>
            )}
          </div>
        )}

        <div className="practice-footer">
          <button
            type="button"
            className="btn btn-primary btn-next"
            disabled={!canGoNext}
            onClick={goNext}
          >
            <span>
              {index + 1 >= items.length ? 'Sonucu Gör' : 'Sonraki Soru'}
            </span>
            <ArrowRight size={17} />
          </button>
        </div>
      </article>
    </div>
  );
}
