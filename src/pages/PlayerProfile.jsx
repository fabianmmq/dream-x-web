// src/pages/PlayerProfile.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { rosterDreamX as players } from '../dashboard.js';

const PURPLE = "#8B5CF6";

export default function PlayerProfile() {
  // Extraemos el "id" de la URL (ej: "genzer")
  const { id } = useParams();
  
  // Buscamos al jugador en nuestra base de datos
  const player = players.find(p => p.id === id);

  // Si el jugador no existe o escribieron mal la URL
  if (!player) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: "white", background: "#0B0B0B" }}>
        <h2 className="akira">JUGADOR NO ENCONTRADO</h2>
      </div>
    );
  }

  return (
    <div style={{ background: "#0B0B0B", minHeight: "100vh", color: "#FFFFFF", padding: "120px 32px 60px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        
        {/* Botón para volver al Roster */}
        <Link to="/roster" style={{ color: PURPLE, textDecoration: "none", fontSize: 14, letterSpacing: "0.1em", fontWeight: 600, display: "inline-block", marginBottom: 40 }}>
          ← VOLVER AL ROSTER
        </Link>

        {/* CONTENEDOR PRINCIPAL ACTUALIZADO (Añadido justifyContent: center) */}
        <div style={{ display: "flex", gap: 64, flexWrap: "wrap", alignItems: "flex-start", justifyContent: "center" }}>
          
          {/* Foto del Jugador (Añadido maxWidth: 450 y objectPosition: top center) */}
          <div style={{ flex: "1 1 300px", maxWidth: 450, border: `1px solid ${PURPLE}`, position: "relative" }}>
            <img 
              src={player.photo} 
              alt={player.tag} 
              style={{ width: "100%", height: "auto", display: "block", background: "#111", minHeight: "400px", objectFit: "cover", objectPosition: "top center" }} 
              onError={(e) => { e.target.src = "https://via.placeholder.com/400x500/111111/8B5CF6?text=FOTO+PENDIENTE" }} 
            />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, #0B0B0B)", height: 100 }} />
          </div>

          {/* Información y Descripción (Añadido minWidth: 0) */}
          <div style={{ flex: "1 1 400px", minWidth: 0 }}>
            <span className="game-badge" style={{ marginBottom: 16 }}>{player.game}</span>
            
            {/* Título adaptable (Añadido overflowWrap: break-word y tamaño ajustado) */}
            <h1 className="akira" style={{ fontSize: "clamp(36px, 6vw, 80px)", lineHeight: 0.9, marginBottom: 8, color: PURPLE, overflowWrap: "break-word" }}>
              {player.tag}
            </h1>
            
            {/* Info extra (Añadido flexWrap) */}
            <div style={{ display: "flex", gap: 16, marginBottom: 32, borderBottom: "1px solid #1E1E1E", paddingBottom: 16, flexWrap: "wrap" }}>
              <span className="tag">{player.region}</span>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, letterSpacing: "0.1em", alignSelf: "center" }}>{player.role}</span>
              <span style={{ color: "#A78BFA", fontSize: 13, fontWeight: "bold", letterSpacing: "0.1em", alignSelf: "center" }}>{player.char}</span>
            </div>

            <h3 className="akira" style={{ fontSize: 20, marginBottom: 16 }}>BIO</h3>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
              {player.description}
            </p>

            <div style={{ display: "flex", gap: 12 }}>
              {player.socials.map(s => (
                <a key={s} href="#" className="social-link" style={{ width: 40, height: 40 }}>{s}</a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}