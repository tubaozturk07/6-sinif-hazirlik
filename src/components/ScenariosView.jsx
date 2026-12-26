import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  FileText,
  Layers,
  Link2,
  PenLine,
  RotateCcw,
  Shuffle,
  Sparkles,
  XCircle
} from 'lucide-react';
import { SCENARIO_SUBJECTS } from '../data/subjectsRegistry.js';
import { getScenarioStats, loadScenarioProgress } from '../db/scenarioProgress.js';

export default function ScenariosView({ onStartScenario, initialSubjectId = null }) {
  const [selectedSubjectId, setSelectedSubjectId] = useState(
    initialSubjectId || SCENARIO_SUBJECTS[0].id
  );
  const subject =
    SCENARIO_SUBJECTS.find((s) => s.id === selectedSubjectId) || SCENARIO_SUBJECTS[0];

  const [selectedPeriodId, setSelectedPeriodId] = useState(subject.periods[0].id);
  const period =
    subject.periods.find((p) => p.id === selectedPeriodId) || subject.periods[0];

  const progressMap = useMemo(() => loadScenarioProgress(), [selectedSubjectId, selectedPeriodId]);

  const handleSelectSubject = (subj) => {
    setSelectedSubjectId(subj.id);
    setSelectedPeriodId(subj.periods[0].id);
  };

  return (
    <div className="scenarios-view">
      <section className="hero-panel" aria-label="Yazılı senaryoları özeti">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <Sparkles size={14} />
            <span>6. Sınıf Hazırlık · MEB Yazılı Senaryoları</span>
          </div>
          <h1 className="hero-title">{subject.name} — Yazılı Senaryoları</h1>
          <p className="hero-subtitle">
            Her senaryonun üzerinde toplam soru sayısı ile doğru, tekrar edilecek ve kalan
            soruların görünür. Soruları 10&apos;ar karışık setler hâlinde çözebilirsin; sistem
            çözdüğün ve zorlandığın soruları senin için hatırlar.
          </p>
        </div>

        <div className="subject-tabs" role="tablist" aria-label="Ders seçimi">
          {SCENARIO_SUBJECTS.map((subj) => {
            const totalScenarios = subj.periods.reduce(
              (acc, p) => acc + p.scenarios.length,
              0
            );
            return (
              <button
                key={subj.id}
                type="button"
                role="tab"
                aria-selected={subj.id === selectedSubjectId}
                className={`subject-tab ${
                  subj.id === selectedSubjectId ? 'subject-tab-active' : ''
                }`}
                onClick={() => handleSelectSubject(subj)}
              >
                <strong>{subj.shortName}</strong>
                <small>{totalScenarios} Senaryo</small>
              </button>
            );
          })}
        </div>

        <div className="period-tabs" role="tablist" aria-label="Yazılı dönemleri">
          {subject.periods.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={p.id === period.id}
              className={`period-tab ${p.id === period.id ? 'period-tab-active' : ''}`}
              onClick={() => setSelectedPeriodId(p.id)}
            >
              <strong>{p.title}</strong>
              <small>{p.scenarios.length} Başlık</small>
            </button>
          ))}
        </div>
      </section>

      <div className="period-banner">
        <div className="period-banner-title">
          <ClipboardList size={18} />
          <div>
            <h2>
              {subject.name} · {period.title}
            </h2>
            <p>
              {period.yearLabel} · {period.sourceNote}
            </p>
          </div>
        </div>
      </div>

      <div className="scenarios-grid">
        {period.scenarios.map((scenario) => {
          const { items, counts } = subject.buildPractice(scenario, 'all');
          const stats = getScenarioStats(items, progressMap);
          const randomSetSize = Math.min(10, stats.total);

          return (
            <article key={scenario.id} className="scenario-card">
              <div className="scenario-card-header">
                <div>
                  <span className="scenario-badge">
                    {subject.shortName} · {period.shortTitle}
                  </span>
                  <h3 className="scenario-title">{scenario.title}</h3>
                </div>
                <div className="scenario-meb-count">
                  <span>Havuz</span>
                  <strong>{stats.total} Soru</strong>
                  <small className="meb-sub-note">MEB: {scenario.mebTotalQuestions} soru</small>
                </div>
              </div>

              <div className="scenario-progress-strip" aria-label="İlerleme durumu">
                <span className="prog-pill prog-pill-ok">
                  <CheckCircle2 size={13} />
                  {stats.correct} Çözüldü
                </span>
                <span className="prog-pill prog-pill-wrong">
                  <XCircle size={13} />
                  {stats.wrong} Tekrar
                </span>
                <span className="prog-pill prog-pill-new">
                  {stats.unseen} Kalan
                </span>
              </div>

              <div className="scenario-outcomes">
                <h4>Kapsadığı Konular ve Öğrenme Çıktıları</h4>
                <ul>
                  {scenario.distribution.map((dist) => {
                    const info = subject.getOutcomeInfo(dist.code);
                    return (
                      <li key={dist.code}>
                        <span className="outcome-code">{info?.code || dist.code}</span>
                        <span className="outcome-topic">{info?.topic || dist.code}</span>
                        <span className="outcome-count">{dist.count} soru</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="scenario-practice-summary">
                <span className="practice-chip practice-chip-open">
                  <PenLine size={14} />
                  {counts.openEnded} Açık Uçlu
                </span>
                <span className="practice-chip practice-chip-match">
                  <Link2 size={14} />
                  {counts.matchingPairs} Eşleştirme
                </span>
                <span className="practice-chip practice-chip-fill">
                  <FileText size={14} />
                  {counts.fillBlank} Boşluk Doldurma
                </span>
              </div>

              <div className="scenario-card-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-block"
                  onClick={() => onStartScenario(subject, period, scenario, 'random-10')}
                >
                  <Shuffle size={17} />
                  <span>{randomSetSize} Karışık Soru Çöz</span>
                </button>

                {stats.wrong > 0 && (
                  <button
                    type="button"
                    className="btn btn-warning-soft btn-block btn-sm"
                    onClick={() => onStartScenario(subject, period, scenario, 'wrong-only')}
                  >
                    <RotateCcw size={15} />
                    <span>Çözemediğim Soruları Tekrar Et ({stats.wrong})</span>
                  </button>
                )}

                <div className="scenario-quick-filters">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onStartScenario(subject, period, scenario, 'open-ended')}
                  >
                    <PenLine size={14} />
                    Açık Uçlu
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onStartScenario(subject, period, scenario, 'matching')}
                  >
                    <Link2 size={14} />
                    Eşleştirme
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onStartScenario(subject, period, scenario, 'fill-blank')}
                  >
                    <Layers size={14} />
                    Boşluk Doldurma
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
