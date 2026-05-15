// src/pages/Home.jsx
import React from 'react';

const PURPLE = "#8B5CF6";

export default function Home() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ background: "#0B0B0B", minHeight: "100vh", color: "#FFFFFF" }}>
      
      {/* ============================================================
         HERO SECTION CON VIDEO DE FONDO
         ============================================================ */}
      <section id="hero" style={{
        minHeight: "100vh",
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 64,
      }}>
        
        {/* EL VIDEO DE FONDO */}
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: "translate(-50%, -50%)",
            zIndex: 1,
          }}
        >
          <source src="/videos/hero-video.mp4" type="video/mp4" />
          Tu navegador no soporta videos.
        </video>

        {/* OVERLAYS DE FONDO */}
        <div className="geo-bg" style={{ zIndex: 2 }}>
          <svg viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.1 }}>
            <line x1="0" y1="450" x2="1440" y2="450" stroke="#8B5CF6" strokeWidth="0.5" />
            <line x1="720" y1="0" x2="720" y2="900" stroke="#8B5CF6" strokeWidth="0.5" />
            <line x1="0" y1="0" x2="720" y2="900" stroke="#8B5CF6" strokeWidth="0.3" />
            <line x1="1440" y1="0" x2="720" y2="900" stroke="#8B5CF6" strokeWidth="0.3" />
            <polygon points="720,100 1200,700 240,700" fill="none" stroke="#8B5CF6" strokeWidth="0.5" />
            <polygon points="720,200 1050,650 390,650" fill="none" stroke="#8B5CF6" strokeWidth="0.3" />
            <circle cx="720" cy="450" r="300" fill="none" stroke="#8B5CF6" strokeWidth="0.3" />
            <circle cx="720" cy="450" r="150" fill="none" stroke="#8B5CF6" strokeWidth="0.4" />
            <rect x="620" y="350" width="200" height="200" fill="none" stroke="#8B5CF6" strokeWidth="0.4" transform="rotate(45 720 450)" />
          </svg>
          
          <div style={{
            position: "absolute",
            top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            width: "60vw", height: "60vw",
            maxWidth: 700, maxHeight: 700,
            background: "radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)",
            borderRadius: "50%",
            animation: "glowPulse 4s ease-in-out infinite",
          }} />
        </div>

        <div className="noise-overlay" style={{ zIndex: 3, opacity: 0.02 }} />

        {/* CONTENIDO TEXTUAL */}
        <div style={{ position: "relative", zIndex: 4, textAlign: "center", padding: "0 24px", maxWidth: 1000 }}>
          <div className="fade-up-1">
            <span className="section-label" style={{ marginBottom: 20, display: "block" }}>
              ◆ Dream X Esports ◆ Est. 2024 ◆ Latinoamérica
            </span>
          </div>
          <h1 className="akira hero-title fade-up-2" style={{
            fontSize: "clamp(52px, 10vw, 130px)",
            lineHeight: 0.92,
            marginBottom: 32,
            letterSpacing: "0.04em",
          }}>
            CONVERTIMOS<br />
            <span style={{ color: PURPLE }}>SUEÑOS</span><br />
            EN VICTORIAS
          </h1>
          <p className="fade-up-3" style={{
            color: "rgba(255,255,255,0.7)",
            fontSize: 16,
            letterSpacing: "0.05em",
            marginBottom: 40,
            maxWidth: 480,
            margin: "0 auto 40px",
            lineHeight: 1.7,
          }}>
            Tekken 8 · Street Fighter 6 · Fighting Games
          </p>
          <div className="fade-up-3" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-primary" style={{ fontSize: 16, padding: "18px 48px" }}
              onClick={() => scrollTo("comunidad")}>
              ÚNETE A LA BATALLA
            </button>
            <button className="btn-outline" onClick={() => scrollTo("identidad")}>
              CONÓCENOS
            </button>
          </div>

          <div style={{
            display: "flex", gap: 48, justifyContent: "center", marginTop: 72,
            flexWrap: "wrap",
          }}>
            {[["2", "Títulos Regionales"], ["50K+", "Seguidores"], ["100+", "Torneos"]].map(([n, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div className="akira" style={{ fontSize: 40, color: PURPLE, lineHeight: 1 }}>{n}</div>
                <div style={{ fontSize: 11, letterSpacing: "0.2em", color: "rgba(255,255,255,0.5)", marginTop: 4, textTransform: "uppercase" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${PURPLE}, transparent)`,
          zIndex: 5,
        }} />
      </section>

      {/* ============================================================
         IDENTIDAD
         ============================================================ */}
      <section id="identidad" style={{ padding: "100px 32px", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", gap: 80, alignItems: "flex-start", flexWrap: "wrap" }} className="two-col">
          <div style={{ flex: "1 1 380px" }}>
            <span className="section-label" style={{ display: "block", marginBottom: 16 }}>◆ Nuestra Identidad</span>
            <h2 className="akira" style={{ fontSize: "clamp(40px, 6vw, 80px)", lineHeight: 0.9, marginBottom: 32 }}>
              EL ESPÍRITU<br />
              <span style={{ color: PURPLE }}>DREAM X</span>
            </h2>
            <div style={{ width: 60, height: 3, background: PURPLE, marginBottom: 32 }} />
            <p style={{
              color: "rgba(255,255,255,0.65)",
              fontSize: 16,
              lineHeight: 1.85,
              letterSpacing: "0.01em",
              marginBottom: 32,
            }}>
              En Dream X Esports, convertimos sueños en victorias. Somos un equipo competitivo especializado en Tekken 8 y Street Fighter 6, unidos por la pasión y la destreza en los juegos de lucha. Cada combate es una oportunidad para demostrar nuestra habilidad y espíritu inquebrantable.
            </p>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 16, lineHeight: 1.85 }}>
              Síguenos y sé testigo de nuestra jornada hacia la grandeza. En Dream X Esports, los sueños no tienen límites.
            </p>
          </div>

          <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: 1, background: "#1A1A1A" }}>
            {[
              { icon: "⚔", title: "COMPETITIVIDAD", desc: "Cada torneo es una batalla por la gloria. Nada menos que el primer lugar." },
              { icon: "🔥", title: "PASIÓN", desc: "El fuego que nos impulsa a entrenar más duro, más inteligente, más rápido." },
              { icon: "👁", title: "VISIÓN", desc: "Construyendo el futuro del FGC latinoamericano desde las bases." },
            ].map(({ icon, title, desc }) => (
              <div key={title} style={{
                background: "#0D0D0D",
                padding: "28px 32px",
                display: "flex", gap: 20, alignItems: "flex-start",
                borderLeft: "3px solid #8B5CF6",
                transition: "background 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.background = "#111111"}
                onMouseLeave={e => e.currentTarget.style.background = "#0D0D0D"}
              >
                <span style={{ fontSize: 24, lineHeight: 1, marginTop: 2 }}>{icon}</span>
                <div>
                  <div className="akira" style={{ fontSize: 16, letterSpacing: "0.15em", marginBottom: 6 }}>{title}</div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, lineHeight: 1.7 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider-rule" />

      {/* ============================================================
         MEDIA
         ============================================================ */}
      <section id="media" style={{ padding: "100px 32px", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56, flexWrap: "wrap", gap: 32 }}>
          <div>
            <span className="section-label" style={{ display: "block", marginBottom: 16 }}>◆ Contenido y Producción</span>
            <h2 className="akira" style={{ fontSize: "clamp(40px, 6vw, 88px)", lineHeight: 0.9 }}>
              IMPACTO<br /><span style={{ color: PURPLE }}>VISUAL</span>
            </h2>
          </div>
          <div style={{ maxWidth: 380 }}>
            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 15, lineHeight: 1.8 }}>
              No solo jugamos, creamos espectáculos. Nuestra productora interna captura la intensidad de cada frame, entregando contenido de la más alta calidad para nuestros fans y un ROI inigualable para las marcas que confían en nosotros. Desde vlogs de torneos hasta highlights de calidad cinematográfica.
            </p>
          </div>
        </div>

        <div className="grid-3">
          {[
            { label: "TOURNAMENT VLOG", ep: "EP. 12", views: "84K VIEWS", accent: PURPLE },
            { label: "HIGHLIGHTS REEL", ep: "Q4 2024", views: "120K VIEWS", accent: "#7C3AED" },
            { label: "PLAYER FOCUS", ep: "SHADOWBLADE", views: "56K VIEWS", accent: "#6D28D9" },
          ].map(({ label, ep, views, accent }) => (
            <div key={label} className="video-card" style={{ background: "#0D0D0D" }}>
              <div style={{
                position: "absolute", inset: 0,
                backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.01) 20px, rgba(255,255,255,0.01) 21px)`,
              }} />
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${accent}11 0%, transparent 60%)` }} />
              <div style={{
                position: "absolute", inset: 0,
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                gap: 12,
              }}>
                <div className="play-btn">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M6 3.5L14 9L6 14.5V3.5Z" fill="white" />
                  </svg>
                </div>
              </div>
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "12px 16px", background: "linear-gradient(transparent, rgba(0,0,0,0.8))" }}>
                <div style={{ fontSize: 10, letterSpacing: "0.2em", color: `${accent}CC`, fontWeight: 700, textTransform: "uppercase", fontFamily: "'Barlow Condensed', sans-serif" }}>{ep}</div>
                <div className="akira" style={{ fontSize: 14, marginTop: 2 }}>{label}</div>
              </div>
              <div style={{ position: "absolute", top: 12, right: 12 }}>
                <span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", fontWeight: 600 }}>{views}</span>
              </div>
              <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 2, background: accent }} />
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 48, marginTop: 56, flexWrap: "wrap" }}>
          {[["500K+", "Visualizaciones totales"], ["85%", "Retención promedio"], ["12", "Videos / Mes"]].map(([n, l]) => (
            <div key={l} className="stat-box">
              <div className="akira" style={{ fontSize: 36, color: PURPLE, lineHeight: 1 }}>{n}</div>
              <div style={{ fontSize: 11, letterSpacing: "0.15em", color: "rgba(255,255,255,0.4)", marginTop: 4, textTransform: "uppercase" }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider-rule" />

      {/* ============================================================
         COMUNIDAD
         ============================================================ */}
      <section id="comunidad" style={{ padding: "100px 32px", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", gap: 80, alignItems: "center", flexWrap: "wrap" }} className="two-col">
          <div style={{ flex: "1 1 380px" }}>
            <span className="section-label" style={{ display: "block", marginBottom: 16 }}>◆ Nuestro Ecosistema</span>
            <h2 className="akira" style={{ fontSize: "clamp(40px, 6vw, 88px)", lineHeight: 0.9, marginBottom: 32 }}>
              NUESTRA<br /><span style={{ color: PURPLE }}>ARENA</span>
            </h2>
            <div style={{ width: 60, height: 3, background: PURPLE, marginBottom: 32 }} />
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 16, lineHeight: 1.85, marginBottom: 40 }}>
              Más que una fanbase, somos un campo de entrenamiento. Únete a nuestra comunidad activa en Discord. Participa en nuestros torneos semanales, encuentra compañeros de sparring y debate el último parche. El próximo campeón podría salir de nuestras filas.
            </p>
            <button className="discord-btn">
              ⚡ ENTRAR AL DISCORD OFICIAL
            </button>
          </div>

          <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { icon: "🏆", n: "Torneos Semanales", d: "Compite cada semana. Sube de rango. Gana premios." },
              { icon: "🎯", n: "Sparring Sessions", d: "Encuentra compañeros de práctica de tu nivel." },
              { icon: "📋", n: "Análisis de Parches", d: "Los expertos explican cada update del meta." },
              { icon: "🌐", n: "Red Latinoamericana", d: "Conectamos a los mejores fighters de la región." },
            ].map(({ icon, n, d }) => (
              <div key={n} style={{
                display: "flex", gap: 16, alignItems: "flex-start",
                padding: "20px 24px",
                background: "#0D0D0D",
                border: "1px solid #1A1A1A",
                transition: "border-color 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = PURPLE}
                onMouseLeave={e => e.currentTarget.style.borderColor = "#1A1A1A"}
              >
                <span style={{ fontSize: 20, lineHeight: 1, marginTop: 2, flexShrink: 0 }}>{icon}</span>
                <div>
                  <div className="akira" style={{ fontSize: 14, letterSpacing: "0.12em", marginBottom: 4 }}>{n}</div>
                  <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, lineHeight: 1.6 }}>{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}