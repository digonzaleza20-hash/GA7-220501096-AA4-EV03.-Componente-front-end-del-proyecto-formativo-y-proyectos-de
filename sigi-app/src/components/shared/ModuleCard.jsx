// Tarjeta del dashboard con animación de elevación al hacer hover
// Al pasar el mouse se eleva y resalta sobre las demás con sombra y escala

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

export default function ModuleCard({ icon, title, description, route }) {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false); // controla si el mouse está encima

  return (
    <div
      onMouseEnter={() => setHovered(true)}   // activa el efecto al entrar
      onMouseLeave={() => setHovered(false)}  // desactiva al salir
      style={{
        ...cardStyle,
        // Cuando hay hover: sube, agranda y sombra más intensa
        transform:  hovered ? "translateY(-16px) scale(1.04)" : "translateY(0) scale(1)",
        boxShadow:  hovered
          ? "0 32px 64px rgba(37,99,235,0.22), 0 8px 24px rgba(0,0,0,0.13)"
          : "0 20px 40px rgba(0,0,0,0.13)",
        // Borde azul sutil aparece al hacer hover
        border: hovered ? "1.5px solid #bfdbfe" : "1.5px solid transparent",
        zIndex: hovered ? 10 : 1, // la tarjeta activa queda encima de las demás
      }}
    >
      <div style={{ fontSize: "50px", marginBottom: "20px" }}>{icon}</div>
      <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "10px", color: "#1e2937" }}>
        {title}
      </h2>
      <p style={{ fontSize: "15px", color: "#64748b", marginBottom: "30px", minHeight: "48px" }}>
        {description}
      </p>
      <Button label="Acceder" onClick={() => navigate(route)} />
    </div>
  );
}

const cardStyle = {
  background: "rgba(255,255,255,0.97)",
  backdropFilter: "blur(12px)",
  borderRadius: "20px",
  width: "320px",
  padding: "35px 25px",
  textAlign: "center",
  cursor: "pointer",
  // Transición suave para todas las propiedades animadas
  transition: "transform 0.3s ease, box-shadow 0.3s ease, border 0.3s ease",
  position: "relative",
};