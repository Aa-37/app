import React, { useState } from "react";
import { trameSteps, hypothesesFamilles } from "../data/trame";

export default function TrameModule() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [showHypotheses, setShowHypotheses] = useState(false);
  const [memorized, setMemorized] = useState<Set<number>>(new Set());

  const toggleMemorized = (n: number) => {
    setMemorized((prev) => {
      const s = new Set(prev);
      s.has(n) ? s.delete(n) : s.add(n);
      return s;
    });
  };

  return (
    <div className="module-container">
      <div className="module-header">
        <h2>📋 La Trame en 7 Étapes</h2>
        <p className="module-subtitle">
          {memorized.size}/7 étapes mémorisées
        </p>
        <div className="progress-bar-container">
          <div
            className="progress-bar"
            style={{ width: `${(memorized.size / 7) * 100}%` }}
          />
        </div>
      </div>

      <div className="steps-grid">
        {trameSteps.map((step) => (
          <div
            key={step.number}
            className={`step-card ${activeStep === step.number ? "expanded" : ""} ${memorized.has(step.number) ? "memorized" : ""}`}
            style={{ borderLeftColor: step.color }}
          >
            <div
              className="step-header"
              onClick={() =>
                setActiveStep(activeStep === step.number ? null : step.number)
              }
            >
              <div className="step-number" style={{ background: step.color }}>
                {step.number}
              </div>
              <div className="step-meta">
                <h3>{step.title}</h3>
                <div className="step-badges">
                  <span className="badge badge-points">{step.points}</span>
                  <span className="badge badge-time">{step.duration}</span>
                </div>
              </div>
              <button
                className={`memorize-btn ${memorized.has(step.number) ? "done" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMemorized(step.number);
                }}
                title={memorized.has(step.number) ? "Marquer comme non mémorisé" : "Marquer comme mémorisé"}
              >
                {memorized.has(step.number) ? "✓" : "○"}
              </button>
            </div>

            {activeStep === step.number && (
              <div className="step-body">
                <div className="step-template">
                  <h4>📝 Formule</h4>
                  <p>{step.template}</p>
                </div>
                <div className="step-tip">
                  <span className="tip-icon">💡</span>
                  <p>{step.tip}</p>
                </div>
                {step.number === 3 && (
                  <button
                    className="btn-secondary"
                    onClick={() => setShowHypotheses(!showHypotheses)}
                  >
                    {showHypotheses ? "▲ Masquer les 5 familles" : "▼ Voir les 5 familles d'hypothèses"}
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {showHypotheses && (
        <div className="hypotheses-section">
          <h3>🔍 Les 5 Familles d'Hypothèses de Fond</h3>
          <div className="hypotheses-grid">
            {hypothesesFamilles.map((fam) => (
              <div key={fam.id} className="famille-card">
                <div className="famille-header">
                  <span className="famille-emoji">{fam.emoji}</span>
                  <div>
                    <h4>{fam.title}</h4>
                    {fam.subtitle && <p className="famille-subtitle">{fam.subtitle}</p>}
                  </div>
                </div>
                <ul className="famille-items">
                  {fam.items.map((item, i) => (
                    <li key={i}>
                      <strong>{item.name}</strong>
                      <span> : {item.desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
