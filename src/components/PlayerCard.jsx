// src/components/PlayerCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const PURPLE_BRIGHT = "#A78BFA";

export default function PlayerCard({ player }) {
  return (
    // Envolvemos toda la tarjeta en un "Link" para que sea clickeable
    <Link to={`/player/${player.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
      <div className="player-card corner-accent" style={{ position: "relative" }}>
        
        {/* Aquí va la foto real del jugador */}
        <div style={{ height: 250, background: "#111", position: "relative", overflow: "hidden" }}>
          <img 
            src={player.photo} 
            alt={player.tag} 
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", transition: "transform 0.3s" }}
            className="player-photo"
            onError={(e) => { e.target.src = "https://via.placeholder.com/300x250/111111/8B5CF6?text=DX" }} // Imagen por defecto si falta la foto
          />
          {/* Un degradado sutil encima de la foto */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, #111111 0%, transparent 50%)" }} />
        </div>

        <div style={{ padding: "20px 20px 16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
            <h3 className="akira" style={{ fontSize: 22, letterSpacing: "0.06em", lineHeight: 1 }}>{player.tag}</h3>
            <span className="tag">{player.region}</span>
          </div>
          <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4, fontWeight: 600 }}>
            {player.role}
          </div>
          <div style={{ color: PURPLE_BRIGHT, fontSize: 13, fontWeight: 600, letterSpacing: "0.05em", marginBottom: 16 }}>
            {player.char}
          </div>
          <div style={{ display: "flex", gap: 6, borderTop: "1px solid #1E1E1E", paddingTop: 16 }}>
            {player.socials.map(s => (
              <span key={s} className="social-link">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}