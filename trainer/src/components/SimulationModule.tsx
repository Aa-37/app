import React, { useState, useEffect, useRef, useCallback } from "react";
import { situations } from "../data/situations";
import { trameSteps } from "../data/trame";

const EXAM_DURATION = 5 * 60; // 5 minutes in seconds

type Phase = "idle" | "running" | "finished";

export default function SimulationModule() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [currentSituation, setCurrentSituation] = useState<typeof situations[0] | null>(null);
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION);
  const [stepChecked, setStepChecked] = useState<Set<number>>(new Set());
  const [notes, setNotes] = useState("");
  const [showTrame, setShowTrame] = useState(false);
  const [history, setHistory] = useState<Array<{ id: number; text: string; steps: number; time: number }>>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const pickRandom = useCallback(() => {
    const idx = Math.floor(Math.random() * situations.length);
    return situations[idx];
  }, []);

  const startExam = () => {
    const sit = pickRandom();
    setCurrentSituation(sit);
    setTimeLeft(EXAM_DURATION);
    setStepChecked(new Set());
    setNotes("");
    setShowTrame(false);
    setPhase("running");
  };

  const stopExam = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setPhase("finished");
    if (currentSituation) {
      setHistory((h) => [
        { id: currentSituation.id, text: currentSituation.text, steps: stepChecked.size, time: EXAM_DURATION - timeLeft },
        ...h.slice(0, 9),
      ]);
    }
  }, [currentSituation, stepChecked.size, timeLeft]);

  useEffect(() => {
    if (phase === "running") {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            stopExam();
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [phase, stopExam]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const progressPct = ((EXAM_DURATION - timeLeft) / EXAM_DURATION) * 100;
  const isUrgent = timeLeft <= 60;

  const toggleStep = (n: number) => {
    setStepChecked((prev) => {
      const s = new Set(prev);
      s.has(n) ? s.delete(n) : s.add(n);
      return s;
    });
  };

  return (
    <div className="module-container">
      <div className="module-header">
        <h2>🎯 Simulation d'Examen</h2>
        <p className="module-subtitle">5 minutes, sujet aléatoire — conditions réelles</p>
      </div>

      {phase === "idle" && (
        <div className="sim-idle">
          <div className="sim-info-cards">
            <div className="sim-info-card">
              <span className="sim-info-icon">⏱️</span>
              <strong>5 minutes</strong>
              <span>Durée réelle de l'oral</span>
            </div>
            <div className="sim-info-card">
              <span className="sim-info-icon">🎲</span>
              <strong>Sujet aléatoire</strong>
              <span>Parmi 77 situations réelles</span>
            </div>
            <div className="sim-info-card">
              <span className="sim-info-icon">📋</span>
              <strong>7 étapes</strong>
              <span>Trame à cocher en temps réel</span>
            </div>
          </div>
          <button className="btn-start" onClick={startExam}>
            ▶ Commencer la simulation
          </button>
          {history.length > 0 && (
            <div className="history-section">
              <h3>📊 Historique récent</h3>
              <div className="history-list">
                {history.map((h, i) => (
                  <div key={i} className="history-item">
                    <span className="history-id">#{h.id}</span>
                    <span className="history-text">{h.text.substring(0, 60)}…</span>
                    <span className="history-meta">{h.steps}/7 étapes · {formatTime(h.time)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {(phase === "running" || phase === "finished") && currentSituation && (
        <div className="sim-running">
          <div className={`timer-bar ${isUrgent ? "urgent" : ""}`}>
            <div className="timer-display">
              <span className="timer-value">{formatTime(timeLeft)}</span>
              <span className="timer-label">{phase === "finished" ? "Terminé !" : "restantes"}</span>
            </div>
            <div className="timer-progress-bg">
              <div
                className="timer-progress-fill"
                style={{
                  width: `${progressPct}%`,
                  background: isUrgent ? "#ef4444" : "#10b981",
                }}
              />
            </div>
            {phase === "running" && (
              <button className="btn-stop" onClick={stopExam}>■ Arrêter</button>
            )}
          </div>

          <div className="sim-subject">
            <div className="subject-header">
              <span className="subject-label">📄 SUJET #{currentSituation.id}</span>
              <div className="subject-badges">
                <span className="badge badge-year">{currentSituation.annee}</span>
                <span className={`badge badge-session badge-${currentSituation.session}`}>
                  {currentSituation.session}
                </span>
              </div>
            </div>
            <p className="subject-text">{currentSituation.text}</p>
          </div>

          <div className="sim-body">
            <div className="sim-checklist">
              <div className="checklist-header">
                <h3>Étapes cochées : {stepChecked.size}/7</h3>
                <button
                  className="btn-ghost"
                  onClick={() => setShowTrame(!showTrame)}
                >
                  {showTrame ? "Masquer trame" : "Voir trame"}
                </button>
              </div>
              <div className="checklist-steps">
                {trameSteps.map((step) => (
                  <button
                    key={step.number}
                    className={`checklist-step ${stepChecked.has(step.number) ? "checked" : ""}`}
                    style={{ borderLeftColor: step.color }}
                    onClick={() => toggleStep(step.number)}
                  >
                    <span className="step-check">{stepChecked.has(step.number) ? "✓" : step.number}</span>
                    <span className="step-label">{step.title}</span>
                    <span className="step-pts">{step.points}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="sim-notes">
              <h3>📝 Notes rapides</h3>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Écrivez vos idées ici : hypothèse de fond, mots-clés, émotions..."
                className="notes-textarea"
                disabled={phase === "finished"}
              />
            </div>
          </div>

          {showTrame && (
            <div className="trame-overlay">
              <div className="trame-quick-ref">
                <div className="trame-qr-header">
                  <h3>📋 Aide-mémoire trame</h3>
                  <button onClick={() => setShowTrame(false)}>✕</button>
                </div>
                {trameSteps.map((s) => (
                  <div key={s.number} className="trame-qr-step" style={{ borderLeftColor: s.color }}>
                    <strong>{s.number}. {s.title}</strong> — {s.tip}
                  </div>
                ))}
              </div>
            </div>
          )}

          {phase === "finished" && (
            <div className="sim-result">
              <h3>🏁 Résultat</h3>
              <div className="result-stats">
                <div className="result-stat">
                  <span className="result-val">{stepChecked.size}/7</span>
                  <span className="result-lbl">étapes cochées</span>
                </div>
                <div className="result-stat">
                  <span className="result-val">{formatTime(EXAM_DURATION - timeLeft)}</span>
                  <span className="result-lbl">temps utilisé</span>
                </div>
                <div className="result-stat">
                  <span className="result-val">
                    {stepChecked.size >= 6 ? "🌟" : stepChecked.size >= 4 ? "👍" : "💪"}
                  </span>
                  <span className="result-lbl">
                    {stepChecked.size >= 6 ? "Excellent !" : stepChecked.size >= 4 ? "Bien !" : "À retravailler"}
                  </span>
                </div>
              </div>
              <div className="result-explica">
                <h4>💡 Analyse recommandée :</h4>
                <p>{currentSituation.explica}</p>
              </div>
              <button className="btn-start" onClick={startExam}>
                🔄 Nouveau sujet
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
