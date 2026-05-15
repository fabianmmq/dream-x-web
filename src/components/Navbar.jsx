// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const PURPLE = "#8B5CF6";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Si estamos en "/", hace scroll suave a la sección.
  // Si estamos en otra ruta, navega a "/" y luego hace scroll.
  const handleNavClick = (sectionId) => {
    if (window.location.pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      // Pequeño delay para que la página Home monte antes del scroll
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        background: scrolled ? "rgba(11,11,11,0.96)" : "transparent",
        borderBottom: scrolled ? "1px solid #1E1E1E" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        transition: "all 0.3s",
        padding: "0 32px",
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Logo — Link lleva a "/" sin recargar */}
      <Link to="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
        <div
          style={{
            width: 36, height: 36,
            background: PURPLE,
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 13, color: "#fff" }}>
            DX
          </span>
        </div>
        <span className="akira" style={{ fontSize: 15, letterSpacing: "0.12em" }}>
          DREAM <span style={{ color: PURPLE }}>X</span> ESPORTS
        </span>
      </Link>

      {/* Links de navegación */}
      <div className="nav-links" style={{ display: "flex", gap: 36 }}>
        <span className="nav-link" onClick={() => handleNavClick("identidad")}>
          Nosotros
        </span>
        {/* Link real a la ruta /roster */}
        <Link to="/roster" className="nav-link">
          Roster
        </Link>
        <span className="nav-link" onClick={() => handleNavClick("media")}>
          Media
        </span>
        {/* Link real a la ruta /comunidad */}
        <Link to="/comunidad" className="nav-link">
          Comunidad
        </Link>
      </div>

      {/* CTA */}
      <Link to="/comunidad">
        <button className="btn-primary" style={{ padding: "10px 24px", fontSize: 13 }}>
          Únete
        </button>
      </Link>
    </nav>
  );
}