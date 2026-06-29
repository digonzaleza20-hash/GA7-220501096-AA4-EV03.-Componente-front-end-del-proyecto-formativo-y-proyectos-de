// Página de inicio de sesión con dos pasos:
// Paso 1: formulario de email y password
// Paso 2: teclado de verificación numérica

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "../components/login/LoginForm";
import SecurityKeypad from "../components/login/SecurityKeypad";

export default function LoginPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState("login"); // controla qué panel se muestra

  // Paso 1: si email y password tienen valor, avanza al teclado
  const handleLogin = ({ email, password }) => {
    if (email && password) {
      setStep("verify");
    }
  };

  // Paso 2: cualquier código de 4 dígitos redirige al dashboard
  const handleVerify = (code) => {
    if (code.length === 4) {
      navigate("/dashboard");
    }
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        {/* Siempre visible: formulario de login */}
        <LoginForm onLogin={handleLogin} />

        {/* Solo visible en paso 2: teclado de verificación */}
        {step === "verify" && (
          <SecurityKeypad onVerify={handleVerify} />
        )}
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.5))",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden"
};

const containerStyle = {
  display: "flex",
  gap: "30px",
  flexWrap: "wrap",
  justifyContent: "center",
  padding: "20px"
};