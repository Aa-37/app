import React, { useState } from "react";
import { emotionCategories, detectEmotionCategory } from "../data/emotions";

export default function EmotionsModule() {
  const [emotion1, setEmotion1] = useState("");
  const [emotion2, setEmotion2] = useState("");
  const [sensation, setSensation] = useState("");
  const [feedback1, setFeedback1] = useState<string | null>(null);
  const [feedback2, setFeedback2] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const check = () => {
    const cat1 = detectEmotionCategory(emotion1);
    const cat2 = detectEmotionCategory(emotion2);
    setFeedback1(
      cat1
        ? `✅ Reconnu : catégorie "${cat1.name}"`
        : "❌ Émotion non reconnue — essayez un synonyme de la liste"
    );
    setFeedback2(
      cat2
        ? `✅ Reconnu : catégorie "${cat2.name}"`
        : "❌ Émotion non reconnue — essayez un synonyme de la liste"
    );
  };

  return (
    <div className="module-container">
      <div className="module-header">
        <h2>💭 Entraînement aux Émotions</h2>
        <p className="module-subtitle">Maîtrisez les 5 catégories d'émotions et leurs sensations physiques</p>
      </div>

      <div className="emotions-layout">
        <div className="emotions-practice">
          <h3>✍️ Pratique libre</h3>
          <p className="hint">Tapez 2 émotions distinctes + 1 sensation physique. Le système détecte la catégorie automatiquement.</p>

          <div className="input-group">
            <label>Émotion 1</label>
            <input
              type="text"
              value={emotion1}
              onChange={(e) => { setEmotion1(e.target.value); setFeedback1(null); }}
              placeholder="ex : heurté, alarmé, abasourdi..."
              className="emotion-input"
            />
            {feedback1 && (
              <span className={`feedback ${feedback1.startsWith("✅") ? "success" : "error"}`}>
                {feedback1}
              </span>
            )}
          </div>

          <div className="input-group">
            <label>Émotion 2</label>
            <input
              type="text"
              value={emotion2}
              onChange={(e) => { setEmotion2(e.target.value); setFeedback2(null); }}
              placeholder="ex : profond désarroi, compassion..."
              className="emotion-input"
            />
            {feedback2 && (
              <span className={`feedback ${feedback2.startsWith("✅") ? "success" : "error"}`}>
                {feedback2}
              </span>
            )}
          </div>

          <div className="input-group">
            <label>Sensation physique</label>
            <input
              type="text"
              value={sensation}
              onChange={(e) => setSensation(e.target.value)}
              placeholder="ex : gorge nouée, rythme cardiaque accéléré..."
              className="emotion-input"
            />
          </div>

          <button className="btn-primary" onClick={check}>
            🔍 Vérifier mes émotions
          </button>

          {emotion1 && emotion2 && sensation && (
            <div className="preview-phrase">
              <h4>📣 Votre formule :</h4>
              <p>
                "Face à cet événement, je suis d'emblée{" "}
                <strong>{emotion1}</strong> par cette situation, tout en
                éprouvant <strong>{emotion2}</strong> quant aux personnes
                impliquées. Physiquement, je sens d'ailleurs{" "}
                <strong>{sensation}</strong>."
              </p>
            </div>
          )}
        </div>

        <div className="emotions-reference">
          <h3>📚 Référentiel des 5 catégories</h3>
          <div className="categories-list">
            {emotionCategories.map((cat) => (
              <div
                key={cat.id}
                className={`category-card ${activeCategory === cat.id ? "active" : ""}`}
                onClick={() =>
                  setActiveCategory(activeCategory === cat.id ? null : cat.id)
                }
              >
                <div className="category-title">
                  <span className="cat-emoji">{cat.emoji}</span>
                  <span>{cat.name}</span>
                  <span className="chevron">{activeCategory === cat.id ? "▲" : "▼"}</span>
                </div>

                {activeCategory === cat.id && (
                  <div className="category-details">
                    <div className="emotion-chips-section">
                      <h5>Émotions :</h5>
                      <div className="chips">
                        {cat.emotions.map((e) => (
                          <button
                            key={e}
                            className="chip chip-emotion"
                            onClick={(ev) => {
                              ev.stopPropagation();
                              if (!emotion1) setEmotion1(e);
                              else setEmotion2(e);
                            }}
                          >
                            {e}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="emotion-chips-section">
                      <h5>Sensations :</h5>
                      <div className="chips">
                        {cat.sensations.map((s) => (
                          <button
                            key={s}
                            className="chip chip-sensation"
                            onClick={(ev) => {
                              ev.stopPropagation();
                              setSensation(s);
                            }}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
