import React, { useMemo, useState } from 'react';
import { BookOpenText, ChevronDown, ChevronUp, Lightbulb, Search, Sparkles } from 'lucide-react';
import { SCENARIO_SUBJECTS } from '../data/subjectsRegistry.js';
import { CONCEPTS } from '../data/concepts.js';

const DKAB_OUTCOME_TO_CONCEPTS = {
  'DKAB.6.1.1': ['nubuvvet-risalet'],
  'DKAB.6.1.2': ['vahiy-teblig'],
  'DKAB.6.1.3': ['ilahi-kitaplar'],
  'DKAB.6.1.4': ['felak-suresi'],
  'DKAB.6.2.1': ['ramazan-oruc'],
  'DKAB.6.2.2': ['sahur-imsak-iftar'],
  'DKAB.6.2.3': ['mukabele-teravih-kadir'],
  'DKAB.6.2.4': ['fitre-iftar-duasi'],
  'DKAB.6.3.1': ['durustluk'],
  'DKAB.6.3.2': ['merhamet'],
  'DKAB.6.3.3': ['adap-nezaket'],
  'DKAB.6.3.4': ['vatan-sehit-gazi'],
  'DKAB.6.3.5': ['vatan-sehit-gazi'],
  'DKAB.6.4.1': ['cahiliye-kabe'],
  'DKAB.6.4.2': ['ailesi-cocuklugu'],
  'DKAB.6.4.3': ['emin-hilfulfudul'],
  'DKAB.6.4.4': ['fil-suresi'],
  'DKAB.6.5.1': ['kultur-gelenek', 'ezan-salavat-mahya', 'mevlit-edebiyat', 'ilahi-musiki']
};

export default function SummariesView() {
  const [selectedSubjectId, setSelectedSubjectId] = useState(SCENARIO_SUBJECTS[0].id);
  const [selectedUnit, setSelectedUnit] = useState('Tümü');
  const [query, setQuery] = useState('');
  const [expandedMap, setExpandedMap] = useState({});

  const toggleExpand = (code) => {
    setExpandedMap((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  const subject =
    SCENARIO_SUBJECTS.find((s) => s.id === selectedSubjectId) || SCENARIO_SUBJECTS[0];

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

  const handleSelectSubject = (subjId) => {
    setSelectedSubjectId(subjId);
    setSelectedUnit('Tümü');
    setQuery('');
    setExpandedMap({});
  };

  return (
    <div className="summaries-view">
      <section className="hero-panel" aria-label="Konu özetleri">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <Sparkles size={14} />
            <span>6. Sınıf Hazırlık · Detaylı Konu Özetleri</span>
          </div>
          <h1 className="hero-title">{subject.name} — Konu Özetleri</h1>
          <p className="hero-subtitle">
            Bu bölümde konuların anlaşılır açıklamaları, önemli bilgi notları ve temel kavramları
            yer alır. Hiç soru yoktur; yazılı öncesi rahatça okuyup tekrar yapabilirsin.
          </p>
        </div>

        <div className="subject-tabs" role="tablist" aria-label="Ders seçimi">
          {SCENARIO_SUBJECTS.map((subj) => (
            <button
              key={subj.id}
              type="button"
              role="tab"
              aria-selected={subj.id === selectedSubjectId}
              className={`subject-tab ${
                subj.id === selectedSubjectId ? 'subject-tab-active' : ''
              }`}
              onClick={() => handleSelectSubject(subj.id)}
            >
              <strong>{subj.shortName}</strong>
              <small>{Object.keys(subj.outcomeBank || {}).length} Özet</small>
            </button>
          ))}
        </div>
      </section>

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
            placeholder="Konu, kavram veya açıklama ara..."
          />
        </label>
      </div>

      <div className="summary-cards-grid summary-cards-grid-wide">
        {filtered.map((outcome) => {
          const shortCode = outcome.code.replace(/^DKAB\./, '');
          const extra = subject.extras?.[outcome.code] || subject.extras?.[shortCode];
          const paragraphs = [];
          const highlights = [];
          const references = [];

          // Açık uçlu soruların yanıtlarından soru işareti olmayan saf açıklama paragrafları
          const allOpen = [
            ...(outcome.openEnded || []),
            ...(extra?.openEnded || [])
          ];
          allOpen.forEach((item) => {
            if (item.sampleAnswer && !paragraphs.includes(item.sampleAnswer)) {
              paragraphs.push(item.sampleAnswer);
            }
            if (item.keyPoints?.length) {
              item.keyPoints.forEach((kp) => {
                if (!highlights.includes(kp)) highlights.push(kp);
              });
            }
          });

          // Boşluk doldurma açıklamalarını da bilgi notlarına ekle
          const allFill = [
            ...(outcome.fillBlank || []),
            ...(extra?.fillBlank || [])
          ];
          allFill.forEach((fb) => {
            if (fb.explanation && !highlights.includes(fb.explanation)) {
              highlights.push(fb.explanation);
            }
          });

          // DKAB için açık eşleme tablosuyla doğru kavram tanımlarını ve ayet/hadis notlarını dahil et
          if (subject.id === 'dkab') {
            const mappedIds = DKAB_OUTCOME_TO_CONCEPTS[outcome.code] || [];
            mappedIds.forEach((cid) => {
              const c = CONCEPTS.find((item) => item.id === cid);
              if (!c) return;
              if (c.definition && !paragraphs.includes(c.definition)) {
                paragraphs.unshift(c.definition);
              }
              if (c.reference && !references.includes(c.reference)) {
                references.push(c.reference);
              }
            });
          }

          const isExpanded = Boolean(expandedMap[outcome.code]);

          return (
            <article key={outcome.code} className="topic-summary-card">
              <div className="topic-summary-header">
                <span className="scenario-badge">{outcome.code}</span>
                <span className="outcome-unit-label">{outcome.unit}</span>
              </div>

              <h2 className="topic-summary-title">
                <BookOpenText size={18} aria-hidden="true" />
                <span>{outcome.topic}</span>
              </h2>

              <p className="topic-summary-lead">{outcome.title}</p>

              {paragraphs.length > 0 && (
                <div className="topic-summary-prose">
                  <h3>Konu Özeti</h3>
                  <p className={isExpanded ? '' : 'summary-clamp'}>
                    {paragraphs[0]}
                  </p>
                  {isExpanded &&
                    paragraphs.slice(1, 3).map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
                </div>
              )}

              {isExpanded && highlights.length > 0 && (
                <div className="topic-summary-block">
                  <h3>
                    <Lightbulb size={14} aria-hidden="true" />
                    <span>Aklında Kalsın · Önemli Bilgiler</span>
                  </h3>
                  <ul>
                    {highlights.slice(0, 8).map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}

              {isExpanded && outcome.matchingPairs?.length > 0 && (
                <div className="topic-summary-block topic-summary-terms">
                  <h3>Temel Kavramlar</h3>
                  <ul>
                    {outcome.matchingPairs.map((pair, idx) => (
                      <li key={idx}>
                        <strong>{pair.left}:</strong> {pair.right}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {isExpanded && references.length > 0 && (
                <div className="topic-summary-reference">
                  {references.slice(0, 2).map((ref, idx) => (
                    <p key={idx}>{ref}</p>
                  ))}
                </div>
              )}

              <button
                type="button"
                className="btn btn-secondary btn-sm summary-toggle-btn"
                onClick={() => toggleExpand(outcome.code)}
                aria-expanded={isExpanded}
              >
                {isExpanded ? (
                  <>
                    <ChevronUp size={16} />
                    <span>Daha Az Göster</span>
                  </>
                ) : (
                  <>
                    <ChevronDown size={16} />
                    <span>Devamını Oku</span>
                  </>
                )}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
