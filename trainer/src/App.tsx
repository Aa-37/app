import React, { useState } from "react";
import "./App.css";
import TrameModule from "./components/TrameModule";
import EmotionsModule from "./components/EmotionsModule";
import AnnalesModule from "./components/AnnalesModule";
import TrapsModule from "./components/TrapsModule";
import SimulationModule from "./components/SimulationModule";

type Tab = "trame" | "emotions" | "annales" | "pieges" | "simulation";

const TABS: { id: Tab; label: string; emoji: string; desc: string }[] = [
  { id: "trame", label: "La Trame", emoji: "📋", desc: "7 étapes à mémoriser" },
  { id: "emotions", label: "Émotions", emoji: "💭", desc: "Saisie libre + détection" },
  { id: "annales", label: "Annales", emoji: "📚", desc: "77 situations réelles" },
  { id: "pieges", label: "Pièges du Jury", emoji: "⚠️", desc: "10 relances + parades" },
  { id: "simulation", label: "Simulation", emoji: "🎯", desc: "Chrono 5 min" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("trame");

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-title">
            <h1>🏥 Trainer Oral Médecine</h1>
            <span className="header-badge">PASS / LAS</span>
          </div>
          <p className="header-sub">Préparez vos oraux autonomie · Partie 2</p>
        </div>
      </header>

      <nav className="tab-nav">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-emoji">{tab.emoji}</span>
            <span className="tab-label">{tab.label}</span>
            <span className="tab-desc">{tab.desc}</span>
          </button>
        ))}
      </nav>

      <main className="app-main">
        {activeTab === "trame" && <TrameModule />}
        {activeTab === "emotions" && <EmotionsModule />}
        {activeTab === "annales" && <AnnalesModule />}
        {activeTab === "pieges" && <TrapsModule />}
        {activeTab === "simulation" && <SimulationModule />}
      </main>

      <footer className="app-footer">
        <p>Trainer Oral Médecine PASS/LAS · 2021–2024 · 77 situations · 10 pièges du jury</p>
      </footer>
    </div>
  );
}
