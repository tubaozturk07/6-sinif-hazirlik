import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, ClipboardList, Search } from 'lucide-react';

export default function SubjectConceptsPanel({
  subject,
  onOpenScenarios,
  onOpenMcqMode = null,
  mcqCount = 0
}) {
  const [selectedUnit, setSelectedUnit] = useState('Tümü');
  const [query, setQuery] = useState('');

  const outcomes = useMemo(
    () => Object.values(subject.outcomeBank || {}),
    [subject.outcomeBank]
  );

  const units = useMemo(() => {
    const seen = [];
    outcomes.forEach((o) => {
      if (o.unit && !seen.includes(o.unit)) seen.push(o.unit);
    });
    return seen;
  }, [outcomes]);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    return outcomes.filter((o) => {
      if (selectedUnit !== 'Tümü' && o.unit !== selectedUnit) return false;
      if (!q) return true;
      return (
        o.code.toLocaleLowerCase('tr-TR').includes(q) ||
        o.topic.toLocaleLowerCase('tr-TR').includes(q) ||
        o.title.toLocaleLowerCase('tr-TR').includes(q) ||
        (o.unit && o.unit.toLocaleLowerCase('tr-TR').includes(q))
      );
    });
  }, [outcomes, selectedUnit, query]);

  const totalScenarios = subject.periods.reduce(
    (acc, p) => acc + p.scenarios.length,
    0
  );

  return (
    <div className="subject-concepts-panel">
      <div className="subject-concepts-banner">
        <div>
          <h2>{subject.name} · Ünite ve Konu Rehberi</h2>
          <p>
            Toplam <strong>{units.length} ünite/tema</strong>,{' '}
            <strong>{outcomes.length} öğrenme çıktısı</strong> ve{' '}
            <strong>{totalScenarios} MEB yazılı senaryosu</strong> hazır.
          </p>
        </div>
        <div className="subject-banner-actions">
          {onOpenMcqMode && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onOpenMcqMode}
            >
              <BookOpen size={17} />
              <span>Çoktan Seçmeli Test ({mcqCount} Soru)</span>
            </button>
          )}
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onOpenScenarios(subject.id)}
          >
            <ClipboardList size={17} />
            <span>{subject.shortName} Senaryolarını Aç</span>
            <ArrowRight size={17} />
          </button>
        </div>
      </div>

      <div className="controls-bar">
        <div className="unit-pills" role="tablist" aria-label="Ünite filtresi">
          <button
            type="button"
            className={`unit-pill ${selectedUnit === 'Tümü' ? 'unit-pill-active' : ''}`}
            onClick={() => setSelectedUnit('Tümü')}
          >
            Tümü ({outcomes.length})
          </button>
          {units.map((u) => (
            <button
              key={u}
              type="button"
              className={`unit-pill ${selectedUnit === u ? 'unit-pill-active' : ''}`}
              onClick={() => setSelectedUnit(u)}
            >
              {u}
            </button>
          ))}
        </div>

        <label className="search-box">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Konu veya öğrenme çıktısı ara..."
          />
        </label>
      </div>

      <div className="outcome-cards-grid">
        {filtered.map((outcome) => (
          <article key={outcome.code} className="outcome-concept-card">
            <div className="outcome-concept-header">
              <span className="scenario-badge">{outcome.code}</span>
              <span className="outcome-unit-label">{outcome.unit}</span>
            </div>
            <h3>{outcome.topic}</h3>
            <p className="outcome-concept-title">{outcome.title}</p>

            {outcome.matchingPairs?.length > 0 && (
              <div className="outcome-key-pairs">
                <strong>Önemli Kavramlar</strong>
                <ul>
                  {outcome.matchingPairs.slice(0, 4).map((pair, idx) => (
                    <li key={idx}>
                      <span>{pair.left}:</span> {pair.right}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <button
              type="button"
              className="btn btn-secondary btn-sm btn-block"
              onClick={() => onOpenScenarios(subject.id)}
            >
              <BookOpen size={15} />
              <span>Bu Dersin Yazılı Sorularını Çöz</span>
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
