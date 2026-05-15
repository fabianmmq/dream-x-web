// src/components/Footer.jsx
import { Link } from "react-router-dom";

const PURPLE = "#8B5CF6";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid #1A1A1A",
        padding: "40px 32px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 24,
      }}
    >
      {/* Logo */}
      <Link to="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
        <div
          style={{
            width: 28, height: 28,
            background: PURPLE,
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 10, color: "#fff" }}>
            DX
          </span>
        </div>
        <span className="akira" style={{ fontSize: 12, letterSpacing: "0.12em", color: "rgba(255,255,255,0.6)" }}>
          DREAM <span style={{ color: PURPLE }}>X</span> ESPORTS
        </span>
      </Link>

      {/* Copyright */}
      <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, letterSpacing: "0.08em" }}>
        © 2024 Dream X Esports — Todos los derechos reservados
      </div>

      {/* Redes sociales */}
      <div style={{ display: "flex", gap: 8 }}>
        {["TW", "YT", "DC", "TK"].map((s) => (
          <a key={s} href="#" className="social-link">
            {s}
          </a>
        ))}
      </div>
    </footer>
  );
}