// Página de login conectada a la API de usuarios
// Valida credenciales contra la base de datos MySQL a través del backend

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUsuario } from "../services/usuariosService";
import LoginForm from "../components/login/LoginForm";
import SecurityKeypad from "../components/login/SecurityKeypad";

export default function LoginPage() {
  const navigate = useNavigate();

  const [step,       setStep]       = useState("login");  // "login" o "verify"
  const [authStatus, setAuthStatus] = useState(null);     // "success" | "error" | null
  const [userName,   setUserName]   = useState("");        // nombre del usuario autenticado
  const [isLoading,  setIsLoading]  = useState(false);    // muestra "Verificando..." en el botón

  const handleLogin = async ({ email, password }) => {
    setIsLoading(true);
    setAuthStatus(null);

    try {
      // Llama a la API con las credenciales ingresadas
      const result = await loginUsuario(email, password);

      if (result.ok) {
        // Autenticación exitosa — muestra el mensaje y pasa al teclado
        setAuthStatus("success");
        setUserName(`${result.data.nombre} ${result.data.apellidos}`);
        setTimeout(() => setStep("verify"), 1500);
      } else {
        // Credenciales incorrectas — muestra mensaje de error
        setAuthStatus("error");
      }
    } catch (err) {
      // Error de conexión con el servidor
      setAuthStatus("error");
      console.error("Error al conectar con la API:", err);
    } finally {
      // Siempre quita el estado de carga al terminar
      setIsLoading(false);
    }
  };

  // Cualquier código de 4 dígitos válido redirige al dashboard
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
        {/* El teclado solo aparece después de autenticación exitosa */}
        {step === "verify" && <SecurityKeypad onVerify={handleVerify} />}
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1586528116311-ad8dd3c83137?ixlib=rb-4.0.3&auto=format&fit=crop&q=80') center/cover no-repeat",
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