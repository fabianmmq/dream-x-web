// src/pages/Comunidad.jsx
import React from 'react';

const PURPLE = "#8B5CF6";

export default function Comunidad() {
  return (
    <div style={{ background: "#0B0B0B", minHeight: "100vh", color: "#FFFFFF", padding: "120px 32px 60px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        
        {/* ENCABEZADO */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span className="section-label" style={{ display: "block", marginBottom: 16 }}>◆ Únete a la Arena</span>
          <h1 className="akira" style={{ fontSize: "clamp(40px, 6vw, 80px)" }}>
            NUESTRA <span style={{ color: PURPLE }}>COMUNIDAD</span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.6)", marginTop: 20, maxWidth: 600, margin: "20px auto 0", fontSize: 16, lineHeight: 1.6 }}>
            Encuentra sparrings, debate el último meta y no te pierdas nuestras transmisiones en vivo. El próximo campeón podría salir de aquí.
          </p>
        </div>

        {/* GRID DE DOS COLUMNAS */}
        <div style={{ display: "flex", gap: 32, flexWrap: "wrap", alignItems: "flex-start" }}>
          
          {/* COLUMNA IZQUIERDA: DISCORD */}
          <div style={{ flex: "1 1 400px", background: "#111", padding: 40, borderTop: `4px solid ${PURPLE}` }}>
            <h3 className="akira" style={{ fontSize: 28, marginBottom: 16 }}>DISCORD OFICIAL</h3>
            <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: 32, lineHeight: 1.7 }}>
              Conéctate a los canales de voz para organizar las retas de Tekken 8 y SF6. Ya sea para cuadrar las chanchas de los eventos o simplemente para hacer sparring nocturno con el roster, aquí es donde pasa la acción diaria.
            </p>
            
            {/* Widget de Discord (Aún usa el ID de ejemplo para la vista previa visual) */}
            <div style={{ borderRadius: 8, overflow: "hidden", background: "#1E1E1E" }}>
              <iframe 
                /* Para que salga tu servidor real aquí, busca el "Widget ID" en los ajustes de tu Discord y cámbialo por el número de abajo */
                src="https://discord.com/widget?id=1228803592962572378&theme=dark"
                width="100%" 
                height="450" 
                allowTransparency="true" 
                frameBorder="0" 
                sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
              ></iframe>
            </div>
            
            {/* BOTÓN CON TU ENLACE DE INVITACIÓN REAL */}
            <a 
              href="https://discord.com/invite/xqHNcyZfaq" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary" 
              style={{ display: "block", textAlign: "center", marginTop: 24, padding: "16px", width: "100%", textDecoration: "none" }}
            >
              ENTRAR AL SERVIDOR
            </a>
          </div>

          {/* COLUMNA DERECHA: TWITCH Y EVENTOS */}
          <div style={{ flex: "1 1 400px", display: "flex", flexDirection: "column", gap: 32 }}>
            
            {/* Reproductor de Twitch */}
            <div style={{ background: "#111", padding: 40, borderTop: `4px solid #9146FF` }}>
              <h3 className="akira" style={{ fontSize: 28, marginBottom: 16 }}>LIVE <span style={{ color: "#9146FF" }}>TWITCH</span></h3>
              <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: 24, lineHeight: 1.7 }}>
                Sigue nuestras transmisiones de torneos, clasificatorias y sesiones de entrenamiento en directo.
              </p>
              
              <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, overflow: "hidden", borderRadius: 8 }}>
                <iframe 
                  /* ENLACE ACTUALIZADO A TU CANAL: dreamx_esports */
                  src="https://player.twitch.tv/?channel=dreamx_esports&parent=localhost" 
                  frameBorder="0" 
                  allowFullScreen={true} 
                  scrolling="no" 
                  style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                ></iframe>
              </div>
            </div>

            {/* Panel Extra de Torneos */}
            <div style={{ background: "linear-gradient(135deg, #111111 0%, #0a0a0a 100%)", padding: 32, border: "1px solid #1E1E1E" }}>
               <h3 className="akira" style={{ fontSize: 20, marginBottom: 16, color: PURPLE }}>PRÓXIMOS EVENTOS</h3>
               <ul style={{ color: "rgba(255,255,255,0.6)", lineHeight: 2, paddingLeft: 20, fontSize: 15 }}>
                 <li>Torneo Semanal Online - Jueves 8:00 PM</li>
                 <li>Sparring Session LAN - Sábados</li>
                 <li>Análisis de VODs y Coaching - Domingos</li>
               </ul>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}