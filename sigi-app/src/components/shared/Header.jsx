// Barra superior con logo imagen + texto, navegación y botón volver

import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import logo from "../../assets/logo.png"; // importa el logo como imagen

export default function Header({ title = "SIGI - Inventory Software" }) {
  const navigate  = useNavigate();
  const location  = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // El botón "Volver" no aparece en el dashboard
  const showBack = location.pathname !== "/dashboard";

  const navLinks = [
    { label: "🏠 Inicio",           path: "/dashboard"   },
    { label: "📦 Inventarios",         path: "/inventarios" },
    { label: "📊 Reportes",            path: "/reportes"    },
    { label: "👥 Gestión de Usuarios", path: "/usuarios"    },
  ];

  return (
    <div style={{ width: "100%", maxWidth: "1200px", position: "relative" }}>
      <div style={headerStyle}>

        {/* Logo: imagen + nombre del sistema en texto */}
        <div style={logoContainerStyle}>
          <img
            src={logo}
            alt="SIGI Logo"
            style={logoImgStyle}
          />
          {/* Texto del logo oculto en pantallas pequeñas si quieres */}
          <span style={logoTextStyle}>SIGI - Inventory Software</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>

          {/* Botón volver al dashboard — solo dentro de módulos */}
          {showBack && (
            <button onClick={() => navigate("/dashboard")} style={backBtnStyle}>
              ← Volver al Dashboard
            </button>
          )}

          {/* Botón menú hamburguesa */}
          <button onClick={() => setMenuOpen(!menuOpen)} style={menuBtnStyle}>
            Menú {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Menú desplegable */}
      {menuOpen && (
        <div style={dropdownStyle}>
          {navLinks.map(link => (
            <button
              key={link.path}
              onClick={() => { navigate(link.path); setMenuOpen(false); }}
              style={{
                ...dropdownItemStyle,
                background: location.pathname === link.path ? "#eff6ff" : "white",
                color:      location.pathname === link.path ? "#2563eb" : "#1e2937",
                fontWeight: location.pathname === link.path ? 700 : 400,
              }}
            >
              {link.label}
            </button>
          ))}

          <div style={{ borderTop: "1px solid #e2e8f0", marginTop: "8px", paddingTop: "8px" }}>
            <button
              onClick={() => { navigate("/"); setMenuOpen(false); }}
              style={{ ...dropdownItemStyle, color: "#ef4444" }}
            >
              🚪 Cerrar sesión
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const headerStyle = {
  background: "rgba(255,255,255,0.95)",
  backdropFilter: "blur(10px)",
  padding: "14px 35px",
  borderRadius: "0 0 16px 16px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const logoContainerStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",       // espacio entre imagen y texto
};

const logoImgStyle = {
  height: "100px",    // altura del logo — ajusta si lo ves muy grande o pequeño
  width: "auto",     // mantiene la proporción original
  objectFit: "contain",
};

const logoTextStyle = {
  fontSize: "20px",
  fontWeight: 700,
  color: "#0f172a",
  letterSpacing: "-0.3px",
};

const backBtnStyle = {
  fontSize: "14px", fontWeight: 600, color: "#2563eb",
  background: "#eff6ff", border: "1px solid #bfdbfe",
  borderRadius: "8px", padding: "8px 16px", cursor: "pointer"
};

const menuBtnStyle = {
  fontSize: "16px", fontWeight: 500, color: "#334155",
  background: "none", border: "none", cursor: "pointer",
  display: "flex", alignItems: "center", gap: "6px"
};

const dropdownStyle = {
  position: "absolute", top: "100%", right: "0",
  background: "white", borderRadius: "12px",
  boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
  border: "1px solid #e2e8f0",
  padding: "8px", minWidth: "240px", zIndex: 100
};

const dropdownItemStyle = {
  display: "block", width: "100%", padding: "12px 16px",
  textAlign: "left", border: "none", borderRadius: "8px",
  fontSize: "15px", cursor: "pointer", transition: "background 0.2s"
};