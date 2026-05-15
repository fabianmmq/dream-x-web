// src/pages/Roster.jsx
import React from 'react';
import { rosterDreamX as players } from "../dashboard.js";
import PlayerCard from "../components/PlayerCard";

const PURPLE = "#8B5CF6";

export default function Roster() {
  return (
    <div style={{ background: "#0B0B0B", minHeight: "100vh", color: "#FFFFFF", padding: "120px 32px 60px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span className="section-label" style={{ display: "block", marginBottom: 16 }}>◆ Competidores Oficiales</span>
          <h1 className="akira" style={{ fontSize: "clamp(40px, 6vw, 80px)" }}>
            EL <span style={{ color: PURPLE }}>ROSTER</span>
          </h1>
        </div>

        {/* Tekken 8 */}
        <div style={{ marginBottom: 56 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
            <span className="game-badge">TEKKEN 8</span>
            <div style={{ flex: 1, height: 1, background: "#1E1E1E" }} />
          </div>
          <div className="roster-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {players.filter(p => p.game === "Tekken 8").map((p) => (
              <PlayerCard key={p.tag} player={p} />
            ))}
          </div>
        </div>

        {/* SF6 */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
            <span className="game-badge" style={{ background: "#6D28D9" }}>STREET FIGHTER 6</span>
            <div style={{ flex: 1, height: 1, background: "#1E1E1E" }} />
          </div>
          <div className="roster-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {players.filter(p => p.game === "Street Fighter 6").map((p) => (
              <PlayerCard key={p.tag} player={p} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}