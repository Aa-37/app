import React, { useState } from "react";
import { traps } from "../data/traps";

export default function TrapsModule() {
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [mastered, setMastered] = useState<Set<number>>(new Set());

  const toggleReveal = (id: number) => {
    setRevealed((prev) => {
      const s = new Set(prev);
      s.has(id) ? s.delete(id) : s.add(id);
      return s;
    });
  };

  const toggleMastered = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setMastered((prev) => {
      const s = new Set(prev);
      s.has(id) ? s.delete(id) : s.add(id);
      return s;
    });
  };

  return (
    <div className="module-container">
      <div className="module-header">
        <h2>⚠️ Pièges du Jury — Top 10</h2>
        <p className="module-subtitle">
          {mastered.size}/10 pièges maîtrisés — Cliquez pour révéler la parade
        </p>
        <div className="progress-bar-container">
          <div className="progress-bar" style={{ width: `${(mastered.size / 10) * 100}%`, background: "#ef4444" }} />
        </div>
      </div>

      <div className="traps-list">
        {traps.map((trap) => (
          <div
            key={trap.id}
            className={`trap-card ${revealed.has(trap.id) ? "revealed" : ""} ${mastered.has(trap.id) ? "mastered" : ""}`}
          >
            <div className="trap-header" onClick={() => toggleReveal(trap.id)}>
              <div className="trap-number">
                <span>{trap.id}</span>
              </div>
              <div className="trap-meta">
                <h3>{trap.title}</h3>
                <p className="trap-context">{trap.context}</p>
              </div>
              <button
                className={`mastered-btn ${mastered.has(trap.id) ? "done" : ""}`}
                onClick={(e) => toggleMastered(trap.id, e)}
                title="Marquer comme maîtrisé"
              >
                {mastered.has(trap.id) ? "✓" : "○"}
              </button>
            </div>

            <div className="trap-relance" onClick={() => toggleReveal(trap.id)}>
              <span className="relance-label">🎭 Relance du jury :</span>
              <p>{trap.relance}</p>
            </div>

            {revealed.has(trap.id) ? (
              <div className="trap-parade">
                <div className="parade-header">
                  <span>🛡️ LA PARADE</span>
                  <button className="btn-hide" onClick={() => toggleReveal(trap.id)}>
                    Masquer
                  </button>
                </div>
                <p>{trap.parade}</p>
                <div className="keywords-row">
                  {trap.keywords.map((kw) => (
                    <span key={kw} className="keyword-chip">{kw}</span>
                  ))}
                </div>
              </div>
            ) : (
              <button className="btn-reveal" onClick={() => toggleReveal(trap.id)}>
                👁️ Révéler la parade
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
