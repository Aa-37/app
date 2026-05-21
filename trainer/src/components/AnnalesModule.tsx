import React, { useState, useMemo } from "react";
import { situations } from "../data/situations";

const CATEGORY_COLORS: Record<string, string> = {
  violence: "#ef4444",
  danger: "#f59e0b",
  révélation: "#8b5cf6",
  détresse: "#3b82f6",
  positif: "#10b981",
};

export default function AnnalesModule() {
  const [filterYear, setFilterYear] = useState<string>("all");
  const [filterSession, setFilterSession] = useState<string>("all");
  const [filterCat, setFilterCat] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<number | null>(null);

  const years = useMemo(
    () => ["all", ...Array.from(new Set(situations.map((s) => s.annee))).sort()],
    []
  );
  const sessions = ["all", "PASS", "LAS"];
  const categories = ["all", "violence", "danger", "révélation", "détresse"];

  const filtered = useMemo(() => {
    return situations.filter((s) => {
      if (filterYear !== "all" && s.annee !== filterYear) return false;
      if (filterSession !== "all" && s.session !== filterSession) return false;
      if (filterCat !== "all" && !s.categories.includes(filterCat)) return false;
      if (search && !s.text.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [filterYear, filterSession, filterCat, search]);

  return (
    <div className="module-container">
      <div className="module-header">
        <h2>📚 Annales PASS/LAS 2021-2024</h2>
        <p className="module-subtitle">{filtered.length} situations / {situations.length} total</p>
      </div>

      <div className="filters-bar">
        <div className="filter-group">
          <label>Année</label>
          <select value={filterYear} onChange={(e) => setFilterYear(e.target.value)}>
            {years.map((y) => (
              <option key={y} value={y}>{y === "all" ? "Toutes" : y}</option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label>Session</label>
          <select value={filterSession} onChange={(e) => setFilterSession(e.target.value)}>
            {sessions.map((s) => (
              <option key={s} value={s}>{s === "all" ? "Toutes" : s}</option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label>Catégorie</label>
          <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>{c === "all" ? "Toutes" : c}</option>
            ))}
          </select>
        </div>
        <div className="filter-group filter-search">
          <label>Recherche</label>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Mot-clé dans le sujet..."
          />
        </div>
      </div>

      <div className="situations-list">
        {filtered.map((sit) => (
          <div
            key={sit.id}
            className={`situation-card ${expanded === sit.id ? "expanded" : ""}`}
            onClick={() => setExpanded(expanded === sit.id ? null : sit.id)}
          >
            <div className="situation-header">
              <div className="situation-badges">
                <span className="badge badge-year">{sit.annee}</span>
                <span className={`badge badge-session badge-${sit.session}`}>{sit.session}</span>
                {sit.categories.map((c) => (
                  <span
                    key={c}
                    className="badge badge-cat"
                    style={{ background: CATEGORY_COLORS[c] || "#6b7280" }}
                  >
                    {c}
                  </span>
                ))}
              </div>
              <span className="situation-id">#{sit.id}</span>
            </div>

            <p className="situation-text">{sit.text}</p>

            {expanded === sit.id && (
              <div className="situation-details">
                <div className="situation-explica">
                  <span className="explica-icon">💡</span>
                  <div>
                    <strong>Analyse des émotions :</strong>
                    <p>{sit.explica}</p>
                  </div>
                </div>
                <div className="categories-detail">
                  {sit.categories.map((c) => (
                    <div key={c} className="cat-detail" style={{ borderLeftColor: CATEGORY_COLORS[c] }}>
                      <strong style={{ color: CATEGORY_COLORS[c] }}>
                        {c.toUpperCase()}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="empty-state">
            <p>Aucune situation ne correspond à vos filtres.</p>
          </div>
        )}
      </div>
    </div>
  );
}
