// Teclado numérico de 4 dígitos para verificación de seguridad
// Llama a onVerify cuando el código tiene exactamente 4 dígitos

import { useState } from "react";

const KEYS = ["1","2","3","4","5","6","7","8","9","","0","⌫"];
const CODE_LENGTH = 4;

export default function SecurityKeypad({ onVerify }) {
  const [code, setCode] = useState("");

  const handleKey = (key) => {
    if (key === "⌫") {
      // Borra el último dígito ingresado
      setCode(prev => prev.slice(0, -1));
      return;
    }
    if (!key || code.length >= CODE_LENGTH) return;
    setCode(prev => prev + key);
  };

  const handleVerify = () => {
    if (code.length === CODE_LENGTH) {
      onVerify(code); // envía el código al padre (LoginPage)
    }
  };

  return (
    <div style={cardStyle}>
      <div style={{ fontSize: "28px", fontWeight: 700, marginBottom: "10px" }}>
        SIGI - Inventory Software
      </div>
      <h2 style={{ fontSize: "24px", marginBottom: "8px" }}>Verificación de Seguridad</h2>
      <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "20px" }}>
        Ingresa tu código de 4 dígitos
      </p>

      {/* Indicador visual de dígitos ingresados */}
      <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginBottom: "24px" }}>
        {Array.from({ length: CODE_LENGTH }).map((_, i) => (
          <div key={i} style={{
            width: "48px", height: "48px", borderRadius: "12px",
            border: `2px solid ${i < code.length ? "#2563eb" : "#e2e8f0"}`,
            background: i < code.length ? "#eff6ff" : "white",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "24px", fontWeight: 700, color: "#1e2937"
          }}>
            {i < code.length ? "●" : ""}
          </div>
        ))}
      </div>

      {/* Grilla del teclado numérico */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px", marginBottom: "16px" }}>
        {KEYS.map((key, i) => (
          <button
            key={i}
            onClick={() => handleKey(key)}
            style={{
              height: "65px", fontSize: key === "⌫" ? "20px" : "24px",
              fontWeight: 600, background: "white",
              border: "2px solid #e2e8f0", borderRadius: "12px",
              cursor: key ? "pointer" : "default",
              color: "#1e2937", transition: "all 0.2s"
            }}
          >
            {key}
          </button>
        ))}
      </div>

      {/* Botón de verificación — deshabilitado hasta tener 4 dígitos */}
      <button
        onClick={handleVerify}
        disabled={code.length < CODE_LENGTH}
        style={{
          width: "100%", padding: "14px",
          background: code.length === CODE_LENGTH
            ? "linear-gradient(135deg,#ef4444,#f87171)"
            : "#e2e8f0",
          color: code.length === CODE_LENGTH ? "white" : "#94a3b8",
          border: "none", borderRadius: "10px",
          fontSize: "16px", fontWeight: 600,
          cursor: code.length === CODE_LENGTH ? "pointer" : "not-allowed",
          transition: "all 0.3s"
        }}
      >
        Verificar código
      </button>
    </div>
  );
}

const cardStyle = {
  background: "rgba(255,255,255,0.95)",
  borderRadius: "20px",
  padding: "40px 35px",
  width: "380px",
  boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
};