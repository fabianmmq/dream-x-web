// src/App.jsx
import './styles/global.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Importamos nuestras páginas
import Home from "./pages/Home";
import Roster from "./pages/Roster";
import Comunidad from "./pages/Comunidad";
import PlayerProfile from "./pages/PlayerProfile"; // <-- NUEVO IMPORT

export default function App() {
  return (
    <BrowserRouter>
      <Navbar /> 
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/roster" element={<Roster />} />
        <Route path="/comunidad" element={<Comunidad />} />
        
        {/* NUEVA RUTA DINÁMICA: El ":id" significa que puede ser /player/genzer, /player/atomik, etc. */}
        <Route path="/player/:id" element={<PlayerProfile />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}