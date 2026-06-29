// Tarjeta de acción dentro de un módulo con efecto hover de elevación
// Se resalta del fondo con sombra de color azul al pasar el mouse

import { useState } from "react";
import Button from "./Button";

export default function ActionCard({ icon, title, description, btnLabel, onAction }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...cardStyle,
        // Hover: sube, escala ligeramente y sombra azul pronunciada
        transform: hovered ? "translateY(-14px) scale(1.05)" : "translateY(0) scale(1)",
        boxShadow: hovered
          ? "0 28px 56px rgba(37,99,235,0.20), 0 6px 20px rgba(0,0,0,0.10)"
          : "0 12px 30px rgba(0,0,0,0.09)",
        // Fondo ligeramente azulado al hacer hover para destacar del panel blanco
        background: hovered ? "#f0f7ff" : "white",
        border: hovered ? "1.5px solid #93c5fd" : "1.5px solid #f1f5f9",
        zIndex: hovered ? 10 : 1,
      }}
    >
      {/* Ícono con pequeña animación de rebote al hacer hover */}
      <div style={{
        fontSize: "58px",
        marginBottom: "20px",
        transition: "transform 0.3s ease",
        transform: hovered ? "scale(1.15)" : "scale(1)",
        display: "inline-block"
      }}>
        {icon}
      </div>

      <h3 style={{ fontSize: "19px", fontWeight: 700, marginBottom: "12px", color: "#1e2937" }}>
        {title}
      </h3>
      <p style={{ fontSize: "15px", color: "#64748b", marginBottom: "30px", lineHeight: 1.55 }}>
        {description}
      </p>

      <Button label={btnLabel} onClick={onAction} />
    </div>
  );
}

const cardStyle = {
  borderRadius: "18px",
  width: "320px",
  padding: "35px 28px",
  textAlign: "center",
  cursor: "pointer",
  transition: "transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease, border 0.3s ease",
  position: "relative",
};