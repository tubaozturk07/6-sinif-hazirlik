import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Eye,
  EyeOff,
  ListChecks,
  Search
} from 'lucide-react';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function SubjectConceptsPanel({
  subject,
  onOpenScenarios,
  onOpenMcqMode = null,
  mcqCount = 0,
  mcqQuestions = [],
  dkabConcepts = null
}) {
  const [selectedUnit, setSelectedUnit] = useState('Tümü');
  const [query, setQuery] = useState('');
  const [showAllMcqs, setShowAllMcqs] = useState(false);
  const [mcqQuery, setMcqQuery] = useState('');
  const [showAnswers, setShowAnswers] = useState(true);
  const [openGroups, setOpenGroups] = useState({});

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

  const groupedMcqs = useMemo(() => {
    const q = mcqQuery.trim().toLocaleLowerCase('tr-TR');
    const conceptMap = {};
    if (dkabConcepts) {
      dkabConcepts.forEach((c) => {
        conceptMap[c.id] = c.term;
      });
    }
    const outcomeMap = {};
    outcomes.forEach((o) => {
      outcomeMap[`${subject.id}-${o.code}`] = `${o.code} · ${o.topic}`;
    });

    const groups = new Map();
    mcqQuestions.forEach((item) => {
      if (q) {
        const hay = `${item.question || ''} ${(item.options || []).join(' ')} ${item.explanation || ''}`.toLocaleLowerCase('tr-TR');
        if (!hay.includes(q)) return;
      }

      let groupKey = item.conceptId || 'diger';
      let groupTitle = 'Diğer Sorular';
      if (dkabConcepts && conceptMap[item.conceptId]) {
        groupTitle = conceptMap[item.conceptId];
      } else if (outcomeMap[item.conceptId]) {
        groupTitle = outcomeMap[item.conceptId];
      } else if (item.conceptId === `${subject.id}-extra`) {
        const bracketMatch = String(item.question || '').match(/^\[([^\]]+)\]/);
        groupKey = bracketMatch ? `extra-${bracketMatch[1]}` : `${subject.id}-extra`;
        groupTitle = bracketMatch ? `${bracketMatch[1]} (Ek Sorular)` : 'Ek Sorular';
      }

      if (!groups.has(groupKey)) {
        groups.set(groupKey, { key: groupKey, title: groupTitle, items: [] });
      }
      groups.get(groupKey).items.push(item);
    });

    return Array.from(groups.values());
  }, [mcqQuestions, mcqQuery, dkabConcepts, outcomes, subject.id]);

  const toggleGroup = (key) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const totalScenarios = subject.periods.reduce(
    (acc, p) => acc + p.scenarios.length,
    0
  );

  const effectiveMcqCount = mcqQuestions.length || mcqCount;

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
              <span>Çoktan Seçmeli Test ({effectiveMcqCount} Soru)</span>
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

      {effectiveMcqCount > 0 && (
        <div className="all-mcq-bar">
          <button
            type="button"
            className={`btn btn-block all-mcq-toggle-btn ${showAllMcqs ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setShowAllMcqs((prev) => !prev)}
            aria-expanded={showAllMcqs}
          >
            <ListChecks size={18} />
            <span>
              {showAllMcqs
                ? `Tüm Çoktan Seçmeli Soruları Gizle (${effectiveMcqCount} Soru)`
                : `Tüm Çoktan Seçmeli Soruları Konulara Göre Gör (${effectiveMcqCount} Soru)`}
            </span>
            {showAllMcqs ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
          </button>

          {showAllMcqs && (
            <div className="all-mcq-browser">
              <div className="all-mcq-toolbar">
                <label className="search-box">
                  <Search size={16} aria-hidden="true" />
                  <input
                    type="search"
                    value={mcqQuery}
                    onChange={(e) => setMcqQuery(e.target.value)}
                    placeholder="Çoktan seçmeli sorularda ara..."
                  />
                </label>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setShowAnswers((prev) => !prev)}
                >
                  {showAnswers ? <EyeOff size={15} /> : <Eye size={15} />}
                  <span>{showAnswers ? 'Cevapları Gizle' : 'Cevapları Göster'}</span>
                </button>
              </div>

              <div className="all-mcq-groups">
                {groupedMcqs.length === 0 ? (
                  <p className="all-mcq-empty">Aramanızla eşleşen soru bulunamadı.</p>
                ) : (
                  groupedMcqs.map((group) => {
                    const isOpen = Boolean(openGroups[group.key]);
                    return (
                      <section key={group.key} className="all-mcq-group">
                        <button
                          type="button"
                          className="all-mcq-group-header"
                          onClick={() => toggleGroup(group.key)}
                          aria-expanded={isOpen}
                        >
                          <span className="all-mcq-group-title">{group.title}</span>
                          <span className="all-mcq-group-meta">
                            <span className="scenario-badge">{group.items.length} soru</span>
                            {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                          </span>
                        </button>

                        {isOpen && (
                          <div className="all-mcq-group-list">
                            {group.items.map((item, idx) => (
                              <article key={item.id || idx} className="all-mcq-card">
                                <div className="all-mcq-card-head">
                                  <span className="all-mcq-num">Soru {idx + 1}</span>
                                  {item.difficulty && (
                                    <span className={`diff-badge diff-${item.difficulty}`}>
                                      {item.difficulty}
                                    </span>
                                  )}
                                </div>
                                <p className="all-mcq-question">{item.question}</p>
                                <ul className="all-mcq-options">
                                  {(item.options || []).map((opt, optIdx) => {
                                    const isCorrect = optIdx === item.answerIndex;
                                    return (
                                      <li
                                        key={optIdx}
                                        className={
                                          showAnswers && isCorrect
                                            ? 'all-mcq-opt all-mcq-opt-correct'
                                            : 'all-mcq-opt'
                                        }
                                      >
                                        <strong>{OPTION_LETTERS[optIdx]})</strong>
                                        <span>{opt}</span>
                                      </li>
                                    );
                                  })}
                                </ul>
                                {showAnswers && item.explanation && (
                                  <p className="all-mcq-explanation">
                                    <strong>Açıklama:</strong> {item.explanation}
                                  </p>
                                )}
                              </article>
                            ))}
                          </div>
                        )}
                      </section>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>
      )}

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
