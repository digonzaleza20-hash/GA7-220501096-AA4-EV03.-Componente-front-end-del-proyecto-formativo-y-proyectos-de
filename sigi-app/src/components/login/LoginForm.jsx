// Formulario de inicio de sesión con mensajes de éxito y error
// authStatus: "success" | "error" | null

import { useState } from "react";
import InputField from "../shared/InputField";
import Button from "../shared/Button";

export default function LoginForm({ onLogin, authStatus, userName, isLoading }) {
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false); // toggle para ver contraseña

  const handleSubmit = () => {
    if (email && password) onLogin({ email, password });
  };

  return (
    <div style={cardStyle}>
      <div style={{ fontSize: "26px", fontWeight: 700, marginBottom: "6px", color: "#0f172a" }}>
        SIGI - Inventory Software
      </div>
      <h1 style={{ fontSize: "22px", fontWeight: 600, margin: "16px 0 6px" }}>
        Iniciar Sesión
      </h1>
      <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "24px" }}>
        Ingresa tus credenciales para continuar
      </p>

      {/* ── Mensaje de ÉXITO ── */}
      {authStatus === "success" && (
        <div style={successBoxStyle}>
          <span style={{ fontSize: "22px" }}>✅</span>
          <div>
            <strong>¡Autenticación satisfactoria!</strong>
            <p style={{ margin: "2px 0 0", fontSize: "13px" }}>
              Bienvenido, {userName}. Redirigiendo...
            </p>
          </div>
        </div>
      )}

      {/* ── Mensaje de ERROR ── */}
      {authStatus === "error" && (
        <div style={errorBoxStyle}>
          <span style={{ fontSize: "22px" }}>❌</span>
          <div>
            <strong>Error en la autenticación</strong>
            <p style={{ margin: "2px 0 0", fontSize: "13px" }}>
              El email o la contraseña no coinciden con ningún usuario registrado.
            </p>
          </div>
        </div>
      )}

      {/* ── Campos del formulario ── */}
      <InputField
        label="Email"
        icon="✉️"
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="tu@email.com"
      />

      {/* Campo de contraseña con toggle para mostrar/ocultar */}
      <div style={{ marginBottom: "20px" }}>
        <label style={{ display: "block", fontSize: "14px", color: "#475569", marginBottom: "6px" }}>
          <strong>👤 Password</strong>
        </label>
        <div style={{ position: "relative" }}>
          <input
            type={showPass ? "text" : "password"}
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            // Al presionar Enter también envía el formulario
            onKeyDown={e => e.key === "Enter" && handleSubmit()}
            style={{
              width: "100%", padding: "14px 48px 14px 16px",
              border: `1px solid ${authStatus === "error" ? "#fca5a5" : "#cbd5e1"}`,
              borderRadius: "10px", fontSize: "16px", background: "white",
              boxSizing: "border-box",
              // Borde rojo si hubo error de autenticación
              outline: authStatus === "error" ? "none" : undefined,
            }}
          />
          {/* Botón para mostrar u ocultar la contraseña */}
          <button
            type="button"
            onClick={() => setShowPass(!showPass)}
            style={{
              position: "absolute", right: "14px", top: "50%",
              transform: "translateY(-50%)", background: "none",
              border: "none", cursor: "pointer", fontSize: "18px", color: "#94a3b8"
            }}
          >
            {showPass ? "🙈" : "👁️"}
          </button>
        </div>
      </div>

      {/* Credenciales de prueba visibles para facilitar el desarrollo */}
      <div style={hintBoxStyle}>
        <p style={{ margin: 0, fontSize: "12px", color: "#64748b" }}>
          <strong>Usuarios de prueba:</strong><br />
          admin@sigi.com / sigi2025<br />
          didier@sigi.com / didier123
        </p>
      </div>

      {/* Botón de login — deshabilitado mientras carga */}
      <div style={{ marginTop: "16px" }}>
        <Button
          label={isLoading ? "Verificando..." : "Iniciar Sesión"}
          onClick={handleSubmit}
          disabled={isLoading}
        />
      </div>
    </div>
  );
}

// ── Estilos ──
const cardStyle = {
  background: "rgba(255,255,255,0.95)",
  borderRadius: "20px",
  padding: "40px 35px",
  width: "380px",
  boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
  color: "#1e2937"
};

const successBoxStyle = {
  display: "flex", alignItems: "flex-start", gap: "12px",
  background: "#f0fdf4", border: "1px solid #86efac",
  borderRadius: "10px", padding: "14px 16px", marginBottom: "20px",
  color: "#166534"
};

const errorBoxStyle = {
  display: "flex", alignItems: "flex-start", gap: "12px",
  background: "#fef2f2", border: "1px solid #fca5a5",
  borderRadius: "10px", padding: "14px 16px", marginBottom: "20px",
  color: "#991b1b",
  // Pequeña animación de sacudida para llamar la atención
  animation: "shake 0.4s ease"
};

const hintBoxStyle = {
  background: "#f8fafc", border: "1px dashed #cbd5e1",
  borderRadius: "8px", padding: "10px 14px", marginTop: "4px"
};