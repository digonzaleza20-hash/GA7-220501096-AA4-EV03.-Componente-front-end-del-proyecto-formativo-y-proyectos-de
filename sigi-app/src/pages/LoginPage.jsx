// Login conectado al contexto global
// Valida contra la lista de usuarios registrados en el sistema

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoginForm from "../components/login/LoginForm";
import SecurityKeypad from "../components/login/SecurityKeypad";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth(); // obtiene la función login del contexto

  const [step,       setStep]       = useState("login");
  const [authStatus, setAuthStatus] = useState(null);
  const [userName,   setUserName]   = useState("");
  const [isLoading,  setIsLoading]  = useState(false);

  const handleLogin = ({ email, password }) => {
    setIsLoading(true);
    setAuthStatus(null);

    // Simula delay de servidor
    setTimeout(() => {
      const user = login(email, password); // busca en la lista global de usuarios

      if (user) {
        setAuthStatus("success");
        setUserName(user.name);
        setTimeout(() => setStep("verify"), 1500);
      } else {
        setAuthStatus("error");
      }
      setIsLoading(false);
    }, 800);
  };

  const handleVerify = (code) => {
    if (code.length === 4) navigate("/dashboard");
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <LoginForm
          onLogin={handleLogin}
          authStatus={authStatus}
          userName={userName}
          isLoading={isLoading}
        />
        {step === "verify" && <SecurityKeypad onVerify={handleVerify} />}
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(rgba(0,0,0,0.4),rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1586528116311-ad8dd3c83137?ixlib=rb-4.0.3&auto=format&fit=crop&q=80') center/cover no-repeat",
  display: "flex", alignItems: "center", justifyContent: "center"
};
const containerStyle = {
  display: "flex", gap: "30px", flexWrap: "wrap",
  justifyContent: "center", padding: "20px"
};